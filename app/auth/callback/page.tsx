'use client';

import {Suspense, useEffect, useRef, useState} from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { authService } from '@/features/auth/services/auth.service';
import { useAuthContext } from '@/providers/auth-provider';
import { Loader2 } from 'lucide-react';


function detectProvider(): string {
  if (typeof window !== 'undefined') {
    const storedProvider = sessionStorage.getItem('oauth_provider');
    if (storedProvider) {
      sessionStorage.removeItem('oauth_provider');
      return storedProvider;
    }
  }
  return 'google';
}

function AuthCallbackContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { handleLoginSuccess } = useAuthContext();
  const [error, setError] = useState<string | null>(null);

  const processedRef = useRef(false);

  useEffect(() => {
    const processCallback = async () => {
      if (processedRef.current) return;

      const code = searchParams.get('code');
      const state = searchParams.get('state');
      const errorParam = searchParams.get('error');

      if (errorParam) {
        const errorDescription = searchParams.get('error_description') || 'Erro ao autenticar';
        setError(errorDescription);
        return;
      }

      if (!code || !state) {
        return;
      }

      processedRef.current = true;

      const provider = detectProvider();

      try {
        const tokens = await authService.loginSocial(provider, code, state);

        const userProfile = await authService.getProfile();

        handleLoginSuccess(tokens, userProfile);

        router.replace('/');

      } catch (err) {
        console.error('OAuth callback error:', err);
        setError('Falha ao obter dados do usuário. Tente novamente.');
        processedRef.current = false;
      }
    };

    processCallback();
  }, [searchParams, router, handleLoginSuccess]);

  const handleRetry = () => {
    router.push('/');
  };

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full mx-4 p-8 bg-white rounded-lg shadow-lg text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-gray-900 mb-2">
            Erro na autenticacao
          </h1>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={handleRetry}
            className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Voltar para o inicio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
        <h1 className="text-xl font-semibold text-gray-900">
          Completando login...
        </h1>
        <p className="text-gray-600 mt-2">
          Aguarde enquanto verificamos suas credenciais
        </p>
      </div>
    </div>
  );
}

function LoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
        <h1 className="text-xl font-semibold text-gray-900">
          Carregando...
        </h1>
      </div>
    </div>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <AuthCallbackContent />
    </Suspense>
  );
}
