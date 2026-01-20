import axios from 'axios';

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

// Interceptor de Requisição
api.interceptors.request.use((config) => {
  // LÓGICA DO TENANT:
  // 1. Em produção, isso virá do subdomínio (ex: loja.site.com -> loja)
  // 2. Em desenvolvimento, podemos forçar um ID fixo ou pegar do LocalStorage
  
  // Exemplo para DEV: Pegar do LocalStorage ou usar um fixo de teste
  let tenantId = "019ba8a9-a6cf-7d08-8de6-eae74e2809c3";
  
  // Se estiver no browser, tenta pegar do storage (útil para testes manuais)
  if (typeof window !== 'undefined') {
    const storedTenant = localStorage.getItem('x-tenant-id');
    if (storedTenant) tenantId = storedTenant;
  }

  // Só injeta o header se ele existir
  if (tenantId) {
    config.headers['X-Tenant-ID'] = tenantId;
  }

  return config;
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
      console.error('Erro na API:', error.response?.status, error.message);
      return Promise.reject(error);
    }
)