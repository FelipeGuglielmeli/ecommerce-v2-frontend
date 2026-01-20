"use client"; // Obrigatório para Context API

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

export default function QueryProvider({ children }: { children: React.ReactNode }) {
  // O useState garante que o Client não seja recriado a cada renderização
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60 * 5, // Dados ficam "frescos" por 5 minutos
        refetchOnWindowFocus: false, // Evita recarregar ao trocar de aba (opcional)
      },
    },
  }));

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}