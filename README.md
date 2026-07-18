# Nexus App

Aplicación web moderna con impacto visual superior, construida con el mejor stack de 2026.

## Stack

| Capa | Tecnología |
|---|---|
| Framework | Next.js 15 + App Router + Server Components |
| Lenguaje | TypeScript 5.7 estricto |
| Estilos | Tailwind CSS 4 + variables CSS oklch |
| Animaciones | Framer Motion 12 + CSS animation-timeline |
| IA | Vercel AI SDK + GPT-4o-mini |
| Base de datos | Prisma 6 + PostgreSQL |
| PWA | next manifest + Service Worker |
| Testing | Vitest + RTL + Cypress + axe-core |
| CI/CD | GitHub Actions + Vercel |

## Características visuales

- Hero con Canvas Particle System animado
- Scroll-driven animations (CSS nativo `animation-timeline`)
- Glassmorphism con `backdrop-filter`
- Gradient mesh con colores oklch
- Efectos de glow y neomorfismo
- Dark mode nativo con next-themes
- Tipografía variable Inter

## Arquitectura: Feature-Sliced Design

```
src/
├── app/              # App Router (layout, pages, API routes)
├── features/         # Módulos de dominio (hero, ai, features, cta)
├── widgets/          # Composiciones complejas (navbar)
└── shared/           # Utilidades, hooks, UI base, providers
```

## Inicio rápido

```bash
git clone https://github.com/alchimie-di-circe/nexus-app
cd nexus-app
npm install
cp .env.example .env.local
# Rellenar variables en .env.local
npm run dev
```

## Deployment

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/alchimie-di-circe/nexus-app)

El proyecto incluye `vercel.json` configurado para multi-region edge deployment.

## Testing

```bash
npm test           # Vitest unit tests
npm run test:e2e   # Cypress E2E + axe accessibility
```

## Lighthouse targets

| Métrica | Objetivo |
|---|---|
| Performance | ≥ 95 |
| Accessibility | ≥ 95 |
| Best Practices | ≥ 95 |
| SEO | ≥ 95 |
