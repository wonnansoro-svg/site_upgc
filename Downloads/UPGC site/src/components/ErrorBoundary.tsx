import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'Une erreur inattendue est survenue.',
    };
  }

  render() {
    if (this.state.hasError) {
      let friendly = this.state.message;
      try {
        const parsed = JSON.parse(this.state.message);
        if (parsed?.error) {
          friendly = `Accès refusé ou erreur de synchronisation (${parsed.operationType} sur ${parsed.path || 'Firestore'}).`;
        }
      } catch {
        // Keep raw message if not JSON
      }

      return (
        <div className="min-h-screen bg-[#FAF8F4] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#E5E0D5] rounded-xl p-8">
            <p className="text-xs uppercase tracking-widest text-[#9A3412] font-semibold">
              Portail UPGC · Alerte Système
            </p>
            <h2 className="text-2xl font-serif font-semibold text-[#1C1917] mt-2">
              Interruption momentanée du service
            </h2>
            <p className="text-sm text-[#57534E] mt-3 leading-relaxed">{friendly}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 px-4 py-2.5 bg-[#14532D] text-white text-sm font-medium rounded-lg hover:bg-[#166534] transition-colors"
            >
              Recharger le portail
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
