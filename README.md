# Vagner Zezo — Portfolio

Portfolio pessoal de desenvolvedor front-end (Vue, Nuxt, React, Next.js, VTEX), com layout editorial escuro e
animações de scroll como diferencial.

🔗 **[vagnerzezo.vercel.app](https://vagnerzezo.vercel.app)**

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript** (`strict`)
- **Tailwind CSS v4**, configuração CSS-first com `@theme` em `src/app/globals.css`
- **GSAP** + `@gsap/react` (ScrollTrigger, SplitText) e **Lenis** para scroll suave
- **Motion** para animações de layout (acordeão, depoimentos)
- **React Three Fiber** + `drei` para a esfera de partículas do hero
- **Zod** + **Resend** no formulário de contato (Server Action)
- Deploy na **Vercel**, pacotes com **pnpm**

## Como rodar

Pré-requisitos: Node.js 20+ e pnpm.

```bash
pnpm install
cp .env.example .env.local   # preencha as variáveis
pnpm dev                     # http://localhost:3000
```

| Script | O que faz |
|---|---|
| `pnpm dev` | servidor de desenvolvimento |
| `pnpm build` | build de produção |
| `pnpm start` | serve o build |
| `pnpm lint` | ESLint |

### Variáveis de ambiente

| Variável | Obrigatória | Descrição |
|---|---|---|
| `RESEND_API_KEY` | sim | chave da API do Resend (só no servidor) |
| `CONTACT_TO_EMAIL` | sim | destino das mensagens do formulário |
| `CONTACT_FROM_EMAIL` | não | remetente de domínio verificado; padrão `onboarding@resend.dev` |

## Estrutura

```
src/
  app/            # layout, página, rotas de case (projetos/[slug]), Server Action, SEO
  components/
    sections/     # seções da página (Server Components)
    motion/       # ilhas client com GSAP/Lenis/Motion
    three/        # esfera do hero (carregada sob demanda)
    ui/           # Logo, SectionLabel, Tag, ArrowLink, JsonLd
    contact/      # ContactForm (useActionState)
  content/        # todo o texto do site, tipado
  lib/            # gsap, rate limit, validações Zod, dados estruturados
  types/          # tipos do conteúdo
```

## Decisões de arquitetura

- **Server Components por padrão.** As seções são renderizadas no servidor; só vira `"use client"` o que tem
  animação, estado ou eventos, como ilhas pequenas. Menos JavaScript enviado ao navegador.
- **Conteúdo separado da UI.** Textos de projetos, experiência, formação, serviços e depoimentos ficam em
  `src/content/*.ts`. Editar conteúdo não exige mexer em componente.
- **GSAP registrado uma vez** em `src/lib/gsap.ts`; componentes usam `useGSAP` com `scope`, o que garante a
  limpeza das animações no unmount.
- **Movimento reduzido respeitado.** Tudo passa por `gsap.matchMedia()` com `prefers-reduced-motion`. Com
  movimento reduzido não há Lenis, pin, scrub nem Three.js: o conteúdo aparece estático e legível.
- **Three.js sob demanda.** A esfera é carregada via `next/dynamic` (`ssr: false`) e roda em modo compacto abaixo
  de 1024px; o fallback é um SVG estático.
- **Formulário com progressive enhancement.** `<form action>` nativo com Server Action: funciona sem JavaScript. O
  mesmo schema Zod valida no client (feedback imediato) e no server (a validação que vale). Tem honeypot e rate
  limit por IP.
- **Segurança.** Cabeçalhos de segurança e CSP em modo Report-Only, configurados em `next.config.ts`.

## Acessibilidade e performance

HTML semântico, foco visível, contraste AA, alvos de toque ≥ 44px, `next/image` com `sizes` e fontes via
`next/font`. Meta: Lighthouse ≥ 90 em Performance e 100 em Acessibilidade.

## Pendências conhecidas

- O rate limit atual é em memória e não persiste entre invocações serverless; o plano é migrar para Upstash Redis
  (ver `src/lib/rate-limit.ts`).
- A CSP ainda está em Report-Only; será ativada quando o console de produção estiver limpo.
