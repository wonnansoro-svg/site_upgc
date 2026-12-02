import React, { useState } from 'react';
import { ArrowLeft, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { UPGC_ASSETS } from '../data/upgcCatalog';
import { signInWithGoogleSSO } from '../firebase';

interface PortalAuthGateProps {
  onBackToShowcase: () => void;
}

export const PortalAuthGate: React.FC<PortalAuthGateProps> = ({ onBackToShowcase }) => {
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      await signInWithGoogleSSO();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Impossible de finaliser la connexion Google SSO.';
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#FAF8F4] flex items-center justify-center p-4 sm:p-8">
      <div className="max-w-4xl w-full bg-white border border-[#E5E0D5] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Institutional Context */}
        <div className="lg:col-span-5 bg-[#00703C] text-white p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={UPGC_ASSETS.logo}
                alt="Logo de l'Université Peleforo Gon Coulibaly"
                referrerPolicy="no-referrer"
                className="w-11 h-11 rounded-full bg-white object-contain p-0.5"
              />
              <div>
                <p className="text-xs uppercase tracking-widest text-emerald-200">
                  Portail Numérique UPGC
                </p>
                <p className="font-serif text-base font-semibold">Korhogo · Système LMD</p>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-serif font-semibold mt-8 leading-snug text-balance">
              Authentification unique sans mot de passe
            </h1>
            <p className="text-sm text-emerald-100/90 mt-3 leading-relaxed">
              Accédez à vos inscriptions en ligne, relevés de notes Génie, paiements de scolarité,
              réservations bibliothèque, messagerie et espace cloud collaboratif.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-emerald-800 space-y-3 text-xs text-emerald-100">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" />
              <span>Connexion unique Google (SSO) — aucun mot de passe à retenir</span>
            </div>
            <div className="flex items-center gap-2.5">
              <KeyRound className="w-4 h-4 text-emerald-300 shrink-0" />
              <span>Vérification multi-facteurs (MFA) activable depuis votre profil</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Lock className="w-4 h-4 text-emerald-300 shrink-0" />
              <span>Confidentialité stricte des données académiques</span>
            </div>
          </div>
        </div>

        {/* Right Sign-In Action */}
        <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between">
          <div>
            <button
              type="button"
              onClick={onBackToShowcase}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-[#1C1917]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Retour au site vitrine UPGC</span>
            </button>

            <h2 className="text-2xl font-serif font-semibold text-[#1C1917] mt-6">
              Accès membre UPGC
            </h2>
            <p className="text-sm text-[#57534E] mt-2 leading-relaxed">
              L’accès au tableau de bord étudiant et enseignant est réservé aux membres identifiés.
              Utilisez votre compte Google institutionnel ou personnel pour ouvrir votre session en
              un clic.
            </p>

            {errorMsg && (
              <div className="mt-5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                {errorMsg}
              </div>
            )}

            <div className="mt-8">
              <button
                type="button"
                disabled={loading}
                onClick={handleGoogleSignIn}
                className="w-full min-h-[48px] px-5 py-3 bg-[#00703C] hover:bg-[#009E60] disabled:opacity-60 text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-3"
              >
                <span>
                  {loading
                    ? 'Ouverture de la session sécurisée...'
                    : 'Se connecter avec Google (SSO sans mot de passe)'}
                </span>
              </button>
            </div>
          </div>

          <p className="mt-8 pt-5 border-t border-[#E5E0D5] text-xs text-[#78716C] leading-relaxed">
            La consultation du site vitrine, des UFR, des actualités et des extraits de la
            bibliothèque reste libre et accessible sans connexion.
          </p>
        </div>
      </div>
    </div>
  );
};
