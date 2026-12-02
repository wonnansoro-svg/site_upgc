import React, { useEffect, useMemo, useState } from 'react';
import { useForm, type FieldPath } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, FileUp, Info } from 'lucide-react';
import { formatFcfa, useLocale } from '../../i18n/LocaleProvider';
import { APPLY_COPY } from '../../content/admissions';
import { LEVELS, PROGRAMS } from '../../content/programs';
import { UI } from '../../content/site';
import type { Level } from '../../types';
import { Stepper } from '../ui/Stepper';
import { PillButton } from '../ui/PillButton';

const DRAFT_KEY = 'upgc-application-draft';
const MAX_SIZE = 5 * 1024 * 1024;
const ACCEPTED = ['application/pdf', 'image/jpeg'];

type ErrorKey = keyof typeof APPLY_COPY.errors;

const fileSchema = z
  .custom<File>((v) => v instanceof File, { message: 'fileMissing' satisfies ErrorKey })
  .refine((f) => ACCEPTED.includes(f.type), { message: 'fileType' satisfies ErrorKey })
  .refine((f) => f.size <= MAX_SIZE, { message: 'fileSize' satisfies ErrorKey });

const schema = z.object({
  level: z.enum(['licence', 'master', 'doctorat', 'certificat'], { message: 'required' satisfies ErrorKey }),
  program: z.string().min(1, { message: 'required' satisfies ErrorKey }),
  firstName: z.string().trim().min(1, { message: 'required' satisfies ErrorKey }),
  lastName: z.string().trim().min(1, { message: 'required' satisfies ErrorKey }),
  email: z.string().trim().email({ message: 'email' satisfies ErrorKey }),
  phone: z.string().trim().regex(/^\+?[\d\s]{8,18}$/, { message: 'phone' satisfies ErrorKey }),
  birthDate: z.string().min(1, { message: 'required' satisfies ErrorKey }),
  bacYear: z.string().regex(/^(19|20)\d{2}$/, { message: 'required' satisfies ErrorKey }),
  bac: fileSchema,
  releves: fileSchema,
  cni: fileSchema,
});

type FormValues = z.infer<typeof schema>;
type TextValues = Omit<FormValues, 'bac' | 'releves' | 'cni'>;
type DocId = 'bac' | 'releves' | 'cni';

const STEP_FIELDS: FieldPath<FormValues>[][] = [
  ['level'],
  ['program'],
  ['firstName', 'lastName', 'email', 'phone', 'birthDate', 'bacYear'],
  ['bac', 'releves', 'cni'],
  [],
];

interface Draft {
  step: number;
  values: Partial<TextValues>;
}

function loadDraft(): Draft {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (raw) return JSON.parse(raw) as Draft;
  } catch {
    /* brouillon illisible : on repart de zéro */
  }
  return { step: 0, values: {} };
}

export interface ApplyPageProps {
  onBack: () => void;
}

export const ApplyPage: React.FC<ApplyPageProps> = ({ onBack }) => {
  const { t, locale } = useLocale();
  const draft = useMemo(loadDraft, []);
  const [step, setStep] = useState(Math.min(draft.step, 3));
  const [dossier, setDossier] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: draft.values,
    mode: 'onTouched',
  });

  const values = watch();
  const level = values.level as Level | undefined;
  const programs = PROGRAMS.filter((p) => !level || p.level === level);
  const chosen = PROGRAMS.find((p) => p.slug === values.program);

  // Sauvegarde du brouillon (sans les fichiers) pour reprendre plus tard
  useEffect(() => {
    const { bac: _b, releves: _r, cni: _c, ...text } = values;
    const toSave: Draft = { step, values: text };
    localStorage.setItem(DRAFT_KEY, JSON.stringify(toSave));
  }, [values, step]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [step]);

  const err = (name: FieldPath<FormValues>) => {
    const msg = errors[name as keyof FormValues]?.message;
    if (!msg) return null;
    const key = (msg in APPLY_COPY.errors ? msg : 'required') as ErrorKey;
    return <p className="text-xs text-[#B91C1C] mt-1.5" role="alert">{t(APPLY_COPY.errors[key])}</p>;
  };

  const next = async () => {
    const ok = await trigger(STEP_FIELDS[step]);
    if (ok) setStep((s) => Math.min(4, s + 1));
  };

  const onSubmit = () => {
    const year = new Date().getFullYear();
    const num = `UPGC-${year}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    setDossier(num);
    localStorage.removeItem(DRAFT_KEY);
  };

  const startOver = () => {
    localStorage.removeItem(DRAFT_KEY);
    reset({});
    setDossier(null);
    setStep(0);
  };

  const input = 'w-full rounded-2xl border border-[#D6D3D1] bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#00703C] focus:ring-2 focus:ring-[#00703C]/20';
  const labelCls = 'block text-xs font-semibold text-[#44403C] mb-1.5';

  return (
    <main data-theme="light" className="min-h-screen bg-[#F7F5F2] text-[#0A0A0A] pt-36 pb-24 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <button type="button" onClick={onBack} className="text-xs font-semibold text-[#78716C] hover:text-[#0A0A0A]">
          ← {t(UI.back)}
        </button>
        <h1 className="font-condensed uppercase text-[clamp(3rem,9vw,6rem)] leading-[0.9] mt-4">{t(APPLY_COPY.title)}</h1>

        <p className="mt-4 flex gap-2 items-start rounded-2xl bg-[#FFF4D6] border border-[#FFD42A] px-4 py-3 text-xs text-[#5C4400]">
          <Info className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          {t(APPLY_COPY.demoNotice)}
        </p>

        {dossier ? (
          <div className="mt-10 bg-white rounded-[28px] p-10 text-center border border-[#E9E9E9] animate-[fadeUp_.6s_ease-out]">
            <CheckCircle2 className="w-16 h-16 mx-auto text-[#00703C] animate-[pop_.6s_cubic-bezier(.2,1.6,.4,1)]" aria-hidden="true" />
            <h2 className="font-grotesk font-light text-4xl mt-4">{t(APPLY_COPY.confirmTitle)}</h2>
            <p className="text-sm text-[#57534E] mt-3">{t(APPLY_COPY.confirmText)}</p>
            <p className="font-mono text-2xl font-semibold mt-2 tracking-wider">{dossier}</p>
            <PillButton variant="ghost" size="sm" className="mt-8" onClick={startOver}>
              {t(APPLY_COPY.reset)}
            </PillButton>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-10 bg-white rounded-[28px] p-6 sm:p-10 border border-[#E9E9E9]">
            <Stepper steps={APPLY_COPY.steps.map((s) => t(s))} current={step} />

            <div className="mt-10 min-h-[260px]">
              {step === 0 && (
                <fieldset>
                  <legend className="font-grotesk text-2xl">{t(APPLY_COPY.levelQuestion)}</legend>
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {LEVELS.map((l) => (
                      <label
                        key={l.id}
                        className={`cursor-pointer rounded-2xl border-2 px-5 py-6 font-condensed uppercase text-3xl transition-colors ${
                          values.level === l.id ? 'border-[#00703C] bg-[#00703C]/5' : 'border-[#E9E9E9] hover:border-[#0A0A0A]/30'
                        }`}
                      >
                        <input
                          type="radio"
                          value={l.id}
                          className="sr-only"
                          {...register('level', { onChange: () => setValue('program', '') })}
                        />
                        {t(l.label)}
                      </label>
                    ))}
                  </div>
                  {err('level')}
                </fieldset>
              )}

              {step === 1 && (
                <fieldset>
                  <legend className="font-grotesk text-2xl">{t(APPLY_COPY.programQuestion)}</legend>
                  <div className="mt-6 space-y-2">
                    {programs.map((p) => (
                      <label
                        key={p.slug}
                        className={`flex items-center justify-between gap-4 cursor-pointer rounded-2xl border-2 px-5 py-4 transition-colors ${
                          values.program === p.slug ? 'border-[#00703C] bg-[#00703C]/5' : 'border-[#E9E9E9] hover:border-[#0A0A0A]/30'
                        }`}
                      >
                        <input type="radio" value={p.slug} className="sr-only" {...register('program')} />
                        <span className="text-sm font-semibold">{t(p.title)}</span>
                        <span className="text-xs text-[#78716C] tabular-nums shrink-0">{formatFcfa(p.fees, locale)}</span>
                      </label>
                    ))}
                  </div>
                  {err('program')}
                </fieldset>
              )}

              {step === 2 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {(
                    [
                      ['firstName', 'text', 'given-name'],
                      ['lastName', 'text', 'family-name'],
                      ['email', 'email', 'email'],
                      ['phone', 'tel', 'tel'],
                      ['birthDate', 'date', 'bday'],
                      ['bacYear', 'text', 'off'],
                    ] as const
                  ).map(([name, type, autoComplete]) => (
                    <div key={name}>
                      <label htmlFor={name} className={labelCls}>
                        {t(APPLY_COPY.fields[name])}
                      </label>
                      <input
                        id={name}
                        type={type}
                        autoComplete={autoComplete}
                        inputMode={name === 'bacYear' ? 'numeric' : undefined}
                        className={input}
                        aria-invalid={Boolean(errors[name])}
                        {...register(name)}
                      />
                      {err(name)}
                    </div>
                  ))}
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <p className="text-xs text-[#78716C]">{t(APPLY_COPY.fileReattach)}</p>
                  {APPLY_COPY.documents.map((d) => {
                    const id = d.id as DocId;
                    const file = values[id];
                    return (
                      <div key={id}>
                        <label
                          htmlFor={`file-${id}`}
                          className={`flex items-center gap-4 cursor-pointer rounded-2xl border-2 border-dashed px-5 py-4 transition-colors ${
                            file instanceof File ? 'border-[#00703C] bg-[#00703C]/5' : 'border-[#D6D3D1] hover:border-[#0A0A0A]/40'
                          }`}
                        >
                          <FileUp className="w-5 h-5 shrink-0 text-[#00703C]" aria-hidden="true" />
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold">{t(d.label)}</span>
                            <span className="block text-xs text-[#78716C] truncate">
                              {file instanceof File ? file.name : t(APPLY_COPY.fileHint)}
                            </span>
                          </span>
                        </label>
                        <input
                          id={`file-${id}`}
                          type="file"
                          accept=".pdf,.jpg,.jpeg,application/pdf,image/jpeg"
                          className="sr-only"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) setValue(id, f, { shouldValidate: true });
                          }}
                        />
                        {err(id)}
                      </div>
                    );
                  })}
                </div>
              )}

              {step === 4 && (
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
                  <div>
                    <dt className="text-xs text-[#78716C]">{t(APPLY_COPY.steps[0])}</dt>
                    <dd className="font-semibold">{level ? t(LEVELS.find((l) => l.id === level)!.label) : '—'}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#78716C]">{t(APPLY_COPY.steps[1])}</dt>
                    <dd className="font-semibold">{chosen ? t(chosen.title) : '—'}</dd>
                  </div>
                  {(['firstName', 'lastName', 'email', 'phone', 'birthDate', 'bacYear'] as const).map((k) => (
                    <div key={k}>
                      <dt className="text-xs text-[#78716C]">{t(APPLY_COPY.fields[k])}</dt>
                      <dd className="font-semibold">{values[k] || '—'}</dd>
                    </div>
                  ))}
                  {APPLY_COPY.documents.map((d) => {
                    const f = values[d.id as DocId];
                    return (
                      <div key={d.id}>
                        <dt className="text-xs text-[#78716C]">{t(d.label)}</dt>
                        <dd className="font-semibold truncate">{f instanceof File ? f.name : '—'}</dd>
                      </div>
                    );
                  })}
                </dl>
              )}
            </div>

            <div className="mt-10 flex items-center justify-between gap-4 border-t border-[#E9E9E9] pt-6">
              {step > 0 ? (
                <PillButton variant="ghost" size="md" onClick={() => setStep((s) => s - 1)}>
                  {t(APPLY_COPY.prev)}
                </PillButton>
              ) : (
                <span className="text-[11px] text-[#78716C]">{t(APPLY_COPY.saved)}</span>
              )}
              {step < 4 ? (
                <PillButton variant="green" size="md" arrow onClick={() => void next()}>
                  {t(APPLY_COPY.next)}
                </PillButton>
              ) : (
                <PillButton variant="accent" size="md" arrow type="submit">
                  {t(APPLY_COPY.submit)}
                </PillButton>
              )}
            </div>
          </form>
        )}
      </div>
    </main>
  );
};
