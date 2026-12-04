import fs from 'fs';
import path from 'path';
import express, { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';
import {
  CmsStore,
  FormSubmission,
  JobOffer,
  NewsArticle,
  SubmissionType,
  TenderItem,
} from './src/types/cms.js';
import { INITIAL_CMS_STORE } from './server/seedData.js';

const PORT = 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'cms-store.json');

function ensureStore(): CmsStore {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    fs.writeFileSync(STORE_PATH, JSON.stringify(INITIAL_CMS_STORE, null, 2), 'utf-8');
    return structuredClone(INITIAL_CMS_STORE);
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as CmsStore;
    if (!parsed.metrics || !Array.isArray(parsed.news)) {
      throw new Error('Invalid store structure');
    }
    return parsed;
  } catch {
    fs.writeFileSync(STORE_PATH, JSON.stringify(INITIAL_CMS_STORE, null, 2), 'utf-8');
    return structuredClone(INITIAL_CMS_STORE);
  }
}

function saveStore(store: CmsStore): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpPath = `${STORE_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), 'utf-8');
  fs.renameSync(tmpPath, STORE_PATH);
}

function sanitizeText(val: unknown, maxLen = 500): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function escapePdfString(input: string): string {
  return input
    .replace(/[^\x20-\x7E]/g, (ch) => {
      const map: Record<string, string> = {
        à: 'a', â: 'a', ä: 'a', é: 'e', è: 'e', ê: 'e', ë: 'e',
        î: 'i', ï: 'i', ô: 'o', ö: 'o', ù: 'u', û: 'u', ü: 'u',
        ç: 'c', À: 'A', É: 'E', È: 'E', Ê: 'E', Ç: 'C', '’': "'", '–': '-', '—': '-',
      };
      return map[ch] ?? ' ';
    })
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function buildPdfBuffer(title: string, subtitle: string, lines: string[]): Buffer {
  const safeLines = [
    'COIC SA - COMPAGNIE IVOIRIENNE DE COTON',
    'Siege Social Korhogo & Direction Generale Abidjan Plateau',
    '----------------------------------------------------------------',
    title,
    subtitle,
    '----------------------------------------------------------------',
    ...lines,
    '----------------------------------------------------------------',
    'Document officiel genere depuis le portail COIC SA (www.coic-sa.ci)',
  ];

  const streamOps: string[] = ['BT', '/F1 11 Tf', '50 760 Td', '16 TL'];
  safeLines.forEach((line, idx) => {
    const escaped = escapePdfString(line);
    if (idx === 0) {
      streamOps.push(`(${escaped}) Tj`);
    } else {
      streamOps.push(`T* (${escaped}) Tj`);
    }
  });
  streamOps.push('ET');
  const streamContent = streamOps.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${Buffer.byteLength(streamContent, 'utf-8')} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf-8'));
    pdf += obj;
  }
  const xrefOffset = Buffer.byteLength(pdf, 'utf-8');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  return Buffer.from(pdf, 'utf-8');
}

function getRoutedEmail(type: SubmissionType, department?: string): string {
  if (type === 'export') return 'export@coic-sa.ci';
  if (type === 'tender') return 'achats@coic-sa.ci';
  if (type === 'recruitment') return 'rh@coic-sa.ci';
  if (department === 'export') return 'export@coic-sa.ci';
  if (department === 'procurement') return 'achats@coic-sa.ci';
  if (department === 'hr') return 'rh@coic-sa.ci';
  return 'info@coic-sa.ci';
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  // Public CMS bootstrap payload
  app.get('/api/cms', (_req: Request, res: Response) => {
    const store = ensureStore();
    res.json(store);
  });

  // Update Campaign Metrics (Back-office CMS)
  app.put('/api/cms/metrics', (req: Request, res: Response) => {
    const store = ensureStore();
    const b = req.body ?? {};
    const producersCount = Number(b.producersCount);
    const seedCottonTons = Number(b.seedCottonTons);
    const ginningPlants = Number(b.ginningPlants);
    const ruralTracksKm = Number(b.ruralTracksKm);
    const yieldKgPerHa = Number(b.yieldKgPerHa);

    if (
      !Number.isFinite(producersCount) || producersCount < 1 ||
      !Number.isFinite(seedCottonTons) || seedCottonTons < 1 ||
      !Number.isFinite(ginningPlants) || ginningPlants < 1
    ) {
      res.status(400).json({ error: 'Invalid numeric campaign metrics' });
      return;
    }

    store.metrics = {
      season: sanitizeText(b.season, 30) || store.metrics.season,
      producersCount: Math.round(producersCount),
      ginningPlants: Math.round(ginningPlants),
      uniwaxOwnership: sanitizeText(b.uniwaxOwnership, 20) || store.metrics.uniwaxOwnership,
      seedCottonTons: Math.round(seedCottonTons),
      fiberExportShare: sanitizeText(b.fiberExportShare, 20) || store.metrics.fiberExportShare,
      ginningOutturn: sanitizeText(b.ginningOutturn, 20) || store.metrics.ginningOutturn,
      ruralTracksKm: Number.isFinite(ruralTracksKm) ? Math.round(ruralTracksKm) : store.metrics.ruralTracksKm,
      yieldKgPerHa: Number.isFinite(yieldKgPerHa) ? Math.round(yieldKgPerHa) : store.metrics.yieldKgPerHa,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    saveStore(store);
    res.json(store.metrics);
  });

  // Create News Article (Back-office CMS)
  app.post('/api/cms/news', (req: Request, res: Response) => {
    const store = ensureStore();
    const b = req.body ?? {};
    const titleFr = sanitizeText(b.titleFr, 200);
    const titleEn = sanitizeText(b.titleEn, 200) || titleFr;
    const summaryFr = sanitizeText(b.summaryFr, 450);
    const summaryEn = sanitizeText(b.summaryEn, 450) || summaryFr;
    const bodyFr = sanitizeText(b.bodyFr, 4000) || summaryFr;
    const bodyEn = sanitizeText(b.bodyEn, 4000) || summaryEn;

    if (!titleFr || !summaryFr) {
      res.status(400).json({ error: 'French title and summary are required' });
      return;
    }

    const slugBase = titleFr
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const article: NewsArticle = {
      id: `news-${Date.now()}`,
      slug: `${slugBase}-${Date.now().toString().slice(-4)}`,
      category: ['institutional', 'industrial', 'rse', 'press'].includes(b.category) ? b.category : 'press',
      date: sanitizeText(b.date, 20) || new Date().toISOString().slice(0, 10),
      author: sanitizeText(b.author, 120) || 'Direction de la Communication COIC SA',
      readTimeMin: Math.max(1, Math.min(20, Number(b.readTimeMin) || 3)),
      imageKey: ['hero', 'ginning', 'uniwax', 'agronomy', 'fiber', 'chairman', 'none'].includes(b.imageKey)
        ? b.imageKey
        : 'none',
      titleFr,
      titleEn,
      summaryFr,
      summaryEn,
      bodyFr,
      bodyEn,
    };

    store.news.unshift(article);
    saveStore(store);
    res.status(201).json(article);
  });

  app.delete('/api/cms/news/:id', (req: Request, res: Response) => {
    const store = ensureStore();
    const initialLen = store.news.length;
    store.news = store.news.filter((n) => n.id !== req.params.id);
    if (store.news.length === initialLen) {
      res.status(404).json({ error: 'Article not found' });
      return;
    }
    saveStore(store);
    res.json({ deleted: req.params.id });
  });

  // Create Tender (Back-office CMS)
  app.post('/api/cms/tenders', (req: Request, res: Response) => {
    const store = ensureStore();
    const b = req.body ?? {};
    const titleFr = sanitizeText(b.titleFr, 220);
    const titleEn = sanitizeText(b.titleEn, 220) || titleFr;
    const reference = sanitizeText(b.reference, 50) || `AO-COIC-${new Date().getFullYear()}-${String(store.tenders.length + 17).padStart(3, '0')}`;
    const deadline = sanitizeText(b.deadline, 20) || '2027-02-15';

    if (!titleFr) {
      res.status(400).json({ error: 'Tender title is required' });
      return;
    }

    const tender: TenderItem = {
      id: `ao-${Date.now()}`,
      reference,
      category: ['inputs', 'industrial', 'logistics', 'services'].includes(b.category) ? b.category : 'industrial',
      status: b.status === 'closed' ? 'closed' : 'open',
      publishedAt: new Date().toISOString().slice(0, 10),
      deadline,
      location: sanitizeText(b.location, 100) || 'Korhogo / Abidjan',
      budgetRange: sanitizeText(b.budgetRange, 80) || 'Sur consultation',
      titleFr,
      titleEn,
      descriptionFr: sanitizeText(b.descriptionFr, 1200) || titleFr,
      descriptionEn: sanitizeText(b.descriptionEn, 1200) || titleEn,
      documentTitleFr: `Dossier d’Appel d’Offres ${reference}`,
      documentTitleEn: `Tender Dossier ${reference}`,
    };

    store.tenders.unshift(tender);
    saveStore(store);
    res.status(201).json(tender);
  });

  app.patch('/api/cms/tenders/:id', (req: Request, res: Response) => {
    const store = ensureStore();
    const tender = store.tenders.find((t) => t.id === req.params.id);
    if (!tender) {
      res.status(404).json({ error: 'Tender not found' });
      return;
    }
    if (req.body?.status === 'open' || req.body?.status === 'closed') {
      tender.status = req.body.status;
    }
    saveStore(store);
    res.json(tender);
  });

  // Create Job Offer (Back-office CMS)
  app.post('/api/cms/jobs', (req: Request, res: Response) => {
    const store = ensureStore();
    const b = req.body ?? {};
    const titleFr = sanitizeText(b.titleFr, 200);
    const titleEn = sanitizeText(b.titleEn, 200) || titleFr;
    if (!titleFr) {
      res.status(400).json({ error: 'Job title is required' });
      return;
    }
    const reqsFr = Array.isArray(b.requirementsFr)
      ? b.requirementsFr.map((r: unknown) => sanitizeText(r, 200)).filter(Boolean)
      : [sanitizeText(b.requirementsFr, 200) || 'Formation supérieure dans le domaine concerné'];
    const reqsEn = Array.isArray(b.requirementsEn)
      ? b.requirementsEn.map((r: unknown) => sanitizeText(r, 200)).filter(Boolean)
      : reqsFr;

    const job: JobOffer = {
      id: `job-${Date.now()}`,
      reference: sanitizeText(b.reference, 40) || `RH-COIC-${new Date().getFullYear()}-${store.jobs.length + 11}`,
      department: sanitizeText(b.department, 120) || 'Direction des Opérations',
      location: sanitizeText(b.location, 120) || 'Korhogo',
      contractType: ['CDI', 'CDD', 'Stage'].includes(b.contractType) ? b.contractType : 'CDI',
      publishedAt: new Date().toISOString().slice(0, 10),
      deadline: sanitizeText(b.deadline, 20) || '2027-02-28',
      status: 'open',
      titleFr,
      titleEn,
      descriptionFr: sanitizeText(b.descriptionFr, 1200) || titleFr,
      descriptionEn: sanitizeText(b.descriptionEn, 1200) || titleEn,
      requirementsFr: reqsFr,
      requirementsEn: reqsEn,
    };

    store.jobs.unshift(job);
    saveStore(store);
    res.status(201).json(job);
  });

  app.patch('/api/cms/jobs/:id', (req: Request, res: Response) => {
    const store = ensureStore();
    const job = store.jobs.find((j) => j.id === req.params.id);
    if (!job) {
      res.status(404).json({ error: 'Job not found' });
      return;
    }
    if (req.body?.status === 'open' || req.body?.status === 'closed') {
      job.status = req.body.status;
    }
    saveStore(store);
    res.json(job);
  });

  // Smart Form Routing (Export B2B, Contact, Recruitment, Tender inquiry)
  app.post('/api/submissions', (req: Request, res: Response) => {
    const store = ensureStore();
    const b = req.body ?? {};
    const type: SubmissionType = ['export', 'contact', 'recruitment', 'tender'].includes(b.type)
      ? b.type
      : 'contact';
    const senderName = sanitizeText(b.senderName, 120);
    const senderEmail = sanitizeText(b.senderEmail, 160);
    const organization = sanitizeText(b.organization, 160);
    const subject = sanitizeText(b.subject, 220);

    if (!senderName || !isValidEmail(senderEmail) || !subject) {
      res.status(400).json({ error: 'Nom, adresse email valide et objet requis.' });
      return;
    }

    const routedEmail = getRoutedEmail(type, sanitizeText(b.department, 40));
    const prefixMap: Record<SubmissionType, string> = {
      export: 'EXP',
      tender: 'ACH',
      recruitment: 'RH',
      contact: 'INF',
    };
    const referenceCode = `${prefixMap[type]}-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const cleanDetails: Record<string, string> = {};
    if (b.details && typeof b.details === 'object') {
      for (const [k, v] of Object.entries(b.details)) {
        const key = sanitizeText(k, 60);
        const val = sanitizeText(String(v ?? ''), 1000);
        if (key && val) cleanDetails[key] = val;
      }
    }

    const submission: FormSubmission = {
      id: `sub-${Date.now()}`,
      referenceCode,
      type,
      routedEmail,
      senderName,
      senderEmail,
      organization: organization || 'Particulier / Candidat',
      subject,
      details: cleanDetails,
      createdAt: new Date().toISOString(),
    };

    store.submissions.unshift(submission);
    if (store.submissions.length > 100) {
      store.submissions = store.submissions.slice(0, 100);
    }
    saveStore(store);

    res.status(201).json({
      submission,
      acknowledgment: {
        referenceCode,
        routedEmail,
        timestamp: submission.createdAt,
      },
    });
  });

  // Real PDF Downloads for Official Documents & Tender Dossiers
  app.get('/api/documents/:id/download', (req: Request, res: Response) => {
    const store = ensureStore();
    const doc = store.documents.find((d) => d.id === req.params.id);
    if (!doc) {
      res.status(404).json({ error: 'Document not found' });
      return;
    }
    const lang = req.query.lang === 'en' ? 'en' : 'fr';
    const title = lang === 'en' ? doc.titleEn : doc.titleFr;
    const desc = lang === 'en' ? doc.descriptionEn : doc.descriptionFr;
    const lines = [
      `Date de publication / Published: ${doc.updatedAt}`,
      `Pages: ${doc.pages}`,
      '',
      desc,
      '',
      'Donnees cles de la campagne / Campaign Highlights:',
      `- Campagne / Season: ${store.metrics.season}`,
      `- Producteurs partenaires / Partner farmers: ${store.metrics.producersCount}`,
      `- Usines d egrenage / Ginning plants: ${store.metrics.ginningPlants} (Korhogo, Dikodougou, M Bengue, Kong)`,
      `- Volume coton-graine / Seed cotton: ${store.metrics.seedCottonTons} MT`,
      `- Taux d egrenage / Ginning outturn: ${store.metrics.ginningOutturn}`,
      `- Participation Uniwax / Uniwax equity stake: ${store.metrics.uniwaxOwnership}`,
      '',
      'Contact B2B Export: export@coic-sa.ci',
      'Contact Institutionnel: info@coic-sa.ci',
    ];

    const pdf = buildPdfBuffer(title, `Reference: ${doc.id.toUpperCase()}`, lines);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${doc.id}-${lang}.pdf"`);
    res.send(pdf);
  });

  app.get('/api/tenders/:id/download', (req: Request, res: Response) => {
    const store = ensureStore();
    const tender = store.tenders.find((t) => t.id === req.params.id);
    if (!tender) {
      res.status(404).json({ error: 'Tender not found' });
      return;
    }
    const lang = req.query.lang === 'en' ? 'en' : 'fr';
    const title = lang === 'en' ? tender.documentTitleEn : tender.documentTitleFr;
    const desc = lang === 'en' ? tender.descriptionEn : tender.descriptionFr;
    const lines = [
      `Reference: ${tender.reference}`,
      `Statut / Status: ${tender.status.toUpperCase()}`,
      `Date limite / Deadline: ${tender.deadline}`,
      `Site / Location: ${tender.location}`,
      `Enveloppe indicative / Budget: ${tender.budgetRange}`,
      '',
      lang === 'en' ? tender.titleEn : tender.titleFr,
      '',
      desc,
      '',
      'Depot des plis / Submission routing: achats@coic-sa.ci',
      'Commission des Marches - COIC SA, Korhogo & Abidjan Plateau',
    ];

    const pdf = buildPdfBuffer(title, `Appel d'Offres ${tender.reference}`, lines);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${tender.reference}-${lang}.pdf"`);
    res.send(pdf);
  });

  // Dynamic SEO sitemap.xml & robots.txt
  app.get('/robots.txt', (req: Request, res: Response) => {
    const host = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\nDisallow: /fr/cms\nDisallow: /en/cms\nSitemap: ${host.replace(/\/$/, '')}/sitemap.xml\n`
    );
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const store = ensureStore();
    const base = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
    const staticPairs = [
      ['/fr/', '/en/'],
      ['/fr/groupe', '/en/group'],
      ['/fr/chaine-de-valeur', '/en/value-chain'],
      ['/fr/pole-textile', '/en/textile-pole'],
      ['/fr/impact-rse', '/en/esg-impact'],
      ['/fr/espace-pro', '/en/pro-portal'],
      ['/fr/actualites', '/en/news'],
      ['/fr/contact', '/en/contact'],
    ];

    const urlsXml = staticPairs
      .flatMap(([frPath, enPath]) => [
        `  <url>
    <loc>${base}${frPath}</loc>
    <xhtml:link rel="alternate" hreflang="fr" href="${base}${frPath}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${base}${enPath}"/>
    <changefreq>weekly</changefreq>
  </url>`,
        `  <url>
    <loc>${base}${enPath}</loc>
    <xhtml:link rel="alternate" hreflang="fr" href="${base}${frPath}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${base}${enPath}"/>
    <changefreq>weekly</changefreq>
  </url>`,
      ])
      .concat(
        store.news.map(
          (n) => `  <url>
    <loc>${base}/fr/actualites/${n.slug}</loc>
    <lastmod>${n.date}</lastmod>
    <changefreq>monthly</changefreq>
  </url>`
        )
      )
      .join('\n');

    res.type('application/xml').send(
      `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlsXml}
</urlset>`
    );
  });

  // Vite dev middleware or production static assets
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`COIC SA platform listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
