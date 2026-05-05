import React, { ErrorInfo, ReactNode } from 'react';
import { AlertCircle, RefreshCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null
    };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    const { children } = this.props;

    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-zinc-950 border border-red-500/20 rounded-2xl p-8 text-center space-y-6">
            <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto">
              <AlertCircle className="text-red-500 w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-white">Ops! Algo deu errado.</h1>
              <p className="text-zinc-500 text-sm">
                Ocorreu um erro inesperado na aplicaÃ§Ã£o. Nossos engenheiros (ou a IA) foram notificados.
              </p>
            </div>
            {this.state.error && (
              <div className="bg-black/50 p-4 rounded-lg border border-zinc-800 text-left overflow-auto max-h-32">
                <code className="text-red-400 text-xs">{this.state.error.message}</code>
              </div>
            )}
            <button
              onClick={() => window.location.reload()}
              className="w-full py-3 bg-zinc-100 text-zinc-950 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-white transition-all"
            >
              <RefreshCcw className="w-4 h-4" /> Recarregar PÃ¡gina
            </button>
          </div>
        </div>
      );
    }

    return children;
  }
}
