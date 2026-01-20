# E-Commerce Frontend - Documentação do Projeto

## Visão Geral
Frontend de um e-commerce genérico multi-tenant construído com Next.js, seguindo princípios de Clean Architecture e DDD. Este projeto se conecta a um backend implementado em Java + Spring Boot.

## Stack Tecnológica

### Core
- **Framework**: Next.js 16.1.1 (App Router)
- **React**: 19.2.3
- **TypeScript**: 5.x
- **Node.js**: 20.x

### Estilização
- **Tailwind CSS**: 4.x
- **shadcn/ui**: Biblioteca de componentes (estilo: new-york)
- **Lucide React**: Ícones
- **class-variance-authority**: Variantes de componentes
- **tailwind-merge**: Merge de classes Tailwind

### Gerenciamento de Estado e Dados
- **TanStack Query (React Query)**: 5.90.16 - Cache, sincronização e gerenciamento de estado servidor
- **Axios**: 1.13.2 - Cliente HTTP

### Ferramentas de Desenvolvimento
- **ESLint**: Linting de código
- **PostCSS**: Processamento CSS

## Arquitetura do Projeto

### Estrutura de Diretórios

```
ecommerce-front/
├── app/                      # Next.js App Router
│   ├── (auth)/              # Grupo de rotas autenticadas
│   ├── (shop)/              # Grupo de rotas da loja
│   ├── layout.tsx           # Layout raiz
│   ├── page.tsx             # Página inicial
│   └── globals.css          # Estilos globais
├── src/
│   ├── features/            # Features organizadas por domínio
│   │   ├── products/
│   │   ├── cart/
│   │   ├── orders/
│   │   ├── auth/
│   │   └── tenant/
│   ├── hooks/               # Hooks customizados compartilhados
│   ├── lib/                 # Utilitários e configurações
│   │   ├── api/            # Configuração do cliente HTTP
│   │   └── utils.ts        # Funções utilitárias
│   ├── providers/           # Context providers e wrappers
│   └── types/               # Tipos TypeScript globais
├── components/              # Componentes compartilhados
│   └── ui/                 # Componentes shadcn/ui
├── public/                  # Arquivos estáticos
└── lib/                    # Biblioteca shadcn/ui
```

### Princípios de Clean Architecture

#### 1. Separation of Concerns
Cada feature é organizada seguindo a estrutura:
```
features/[domain]/
├── components/         # Componentes UI específicos do domínio
├── hooks/             # Hooks da feature (queries, mutations)
├── services/          # Lógica de negócio e comunicação com API
├── types/             # Tipos TypeScript do domínio
└── utils/             # Utilitários específicos do domínio
```

#### 2. Dependency Rule
- Camadas externas (UI) dependem de camadas internas (domínio)
- Camadas internas nunca dependem de camadas externas
- Services não conhecem componentes React
- Componentes não fazem chamadas HTTP diretas

#### 3. Domain-Driven Design (DDD)
- Features organizadas por domínio de negócio
- Cada feature encapsula sua lógica e apresentação
- Linguagem ubíqua mantida entre frontend e backend
- Bounded contexts respeitados

### Padrões e Convenções

#### Componentes
- **Server Components por padrão** (Next.js 16 App Router)
- **Client Components**: usar diretiva 'use client' apenas quando necessário
- **Nomenclatura**: PascalCase para componentes
- **Arquivos**: kebab-case para arquivos

#### Hooks Customizados
- **Prefixo**: Sempre começar com `use`
- **React Query**: Hooks para queries e mutations
  - `useProducts()` - fetch de produtos
  - `useCreateOrder()` - criação de pedido
  - `useCart()` - gerenciamento do carrinho

#### Gerenciamento de Estado
- **Estado Servidor**: React Query (queries, mutations, cache)
- **Estado Local**: useState, useReducer
- **Estado Global**: Context API (apenas quando necessário)
- **Estado de URL**: useSearchParams, useRouter

#### Estilização
- **Tailwind CSS**: Utility-first
- **Componentes shadcn/ui**: Customizáveis e acessíveis
- **Variantes**: class-variance-authority (cva)
- **Tema**: CSS variables definidas em globals.css

## Multi-Tenancy

### Estratégia
- **Identificação**: Tenant identificado via subdomain ou header
- **Configuração**: Cada tenant pode ter tema e configurações próprias
- **Isolamento**: Dados isolados por tenant no backend

### Implementação Frontend
- Context Provider para tenant atual
- Customização de tema por tenant
- Validação de acesso por tenant

## Integração com Backend

### API Client
- **Base URL**: Configurada via variáveis de ambiente
- **Interceptors**:
  - Adicionar token de autenticação
  - Adicionar tenant ID nos headers
  - Tratamento global de erros
  - Refresh token automático

### Autenticação
- **Estratégia**: JWT (JSON Web Tokens)
- **Storage**: httpOnly cookies (quando possível)
- **Flow**: Login → Token → Refresh → Logout

### Convenções de API
- **REST**: Endpoints RESTful
- **Formato**: JSON
- **Paginação**: Query params (page, size, sort)
- **Filtros**: Query params

## Variáveis de Ambiente

```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Scripts Disponíveis

```bash
npm run dev      # Desenvolvimento (http://localhost:3000)
npm run build    # Build de produção
npm run start    # Servidor de produção
npm run lint     # Lint do código
```

## Roadmap Inicial

### Fase 1: Setup e Estrutura
- [x] Configuração inicial do projeto
- [x] Setup Tailwind CSS
- [x] Setup shadcn/ui
- [x] Setup React Query
- [x] Setup Axios
- [ ] Configurar API client
- [ ] Configurar providers
- [ ] Criar estrutura de features

### Fase 2: Autenticação
- [ ] Tela de login
- [ ] Tela de registro
- [ ] Fluxo de autenticação
- [ ] Proteção de rotas
- [ ] Refresh token

### Fase 3: Features Core
- [ ] Listagem de produtos
- [ ] Detalhes do produto
- [ ] Carrinho de compras
- [ ] Checkout
- [ ] Pedidos do usuário

### Fase 4: Multi-Tenancy
- [ ] Tenant provider
- [ ] Tema customizável
- [ ] Configurações por tenant

### Fase 5: Otimizações
- [ ] SEO
- [ ] Performance
- [ ] Acessibilidade
- [ ] Testes

## Boas Práticas

### Código
- TypeScript strict mode habilitado
- Validação de tipos em tempo de compilação
- Evitar `any`, usar tipos específicos
- Prefer interfaces para objetos públicos
- Prefer type aliases para unions/intersections

### Performance
- Lazy loading de componentes pesados
- Imagens otimizadas com next/image
- Code splitting por rota
- Memoization quando necessário (useMemo, useCallback)
- React Query para cache automático

### Acessibilidade
- Componentes shadcn/ui já são acessíveis
- ARIA labels quando necessário
- Navegação por teclado
- Contraste de cores adequado

### Segurança
- Sanitização de inputs
- Validação no cliente e servidor
- Proteção contra XSS
- CSRF tokens (se necessário)
- Headers de segurança configurados

## Próximos Passos

1. Configurar o API client com axios e interceptors
2. Criar os providers (QueryClient, Auth, Tenant)
3. Implementar estrutura de uma feature completa (exemplo: products)
4. Criar componentes base compartilhados
5. Implementar sistema de autenticação

## Notas Importantes

- Este é um projeto multi-tenant, sempre considerar o contexto do tenant
- Backend segue DDD e Clean Architecture - manter alinhamento conceitual
- Priorizar Server Components para melhor performance
- Usar React Query como fonte única de verdade para dados do servidor
- Seguir convenções do Next.js 16 App Router
