import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {hasError: false, message: ''};
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let readable = 'Se produjo un error inesperado en la aplicación.';
    try {
      const parsed = JSON.parse(error.message);
      if (parsed && typeof parsed.error === 'string') {
        if (parsed.error.includes('permission-denied') || parsed.error.includes('Missing or insufficient permissions')) {
          readable = 'No tienes permisos para completar esta sincronización en la nube. Verifica tu sesión e inténtalo de nuevo.';
        } else {
          readable = parsed.error;
        }
      }
    } catch {
      if (error.message) {
        readable = error.message;
      }
    }
    return {hasError: true, message: readable};
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('App ErrorBoundary caught:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-dvh flex items-center justify-center bg-[#07060B] px-6 py-12 text-[#F8F7FC]">
          <div className="studio-card max-w-md w-full rounded-2xl p-8 text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-[#A78BFA] mb-3">
              SEX CODE · Recuperación de sesión
            </p>
            <h1 className="font-display text-2xl font-semibold text-white mb-3">
              Algo se ha desajustado en el estudio
            </h1>
            <p className="text-sm text-[#B6B1C9] leading-relaxed mb-6">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-medium text-sm px-5 py-3 transition-colors cursor-pointer"
            >
              Recargar aplicación
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
