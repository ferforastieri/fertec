# Fertec — Portfólio de Fernando Forastieri

Portfólio profissional de Fernando Forastieri, engenheiro de software fullstack. Reúne apresentação, projetos e currículo em uma experiência editorial, responsiva e disponível em português, inglês e espanhol.

**Site:** [fer.tec.br](https://fer.tec.br)

## Sobre

O projeto foi construído para apresentar trabalho, trajetória e competências sem parecer um catálogo genérico. A interface combina tipografia editorial, temas claro e escuro, navegação flutuante e animações discretas.

## Funcionalidades

- Landing page única com hero, currículo completo e projetos na mesma página.
- Idioma detectado automaticamente pelo navegador (português, inglês ou espanhol), sem seletor.
- Painel em `/admin` para editar perfil, currículo, competências, projetos e artigos sem novo deploy.
- Artigos públicos apenas por link direto em `/artigos/<slug>/`, fora da landing page, da navegação e do sitemap.
- Currículo completo com download em PDF no idioma atual.
- Tema claro e escuro com preferência persistida.
- PWA instalável com navegação offline básica.
- Layout responsivo, pensado primeiro para celular e leitura por recrutadores.
- Rotas antigas (`/curriculo/`, `/projetos/` e `/projetos/<slug>/`) redirecionam para as âncoras da landing.

## Stack

| Camada | Tecnologias |
| --- | --- |
| Aplicação | Next.js 16, React 19 e TypeScript |
| Estilo | Tailwind CSS 4, Manrope e Instrument Serif |
| Conteúdo | Cloudflare D1 |
| Interface | next-intl |
| PDF | jsPDF |
| Animações | Web Animations API e `requestAnimationFrame` |
| Hospedagem | Cloudflare Workers (OpenNext) |

## Arquitetura

```text
app/
├── (portfolio)/
│   ├── page.tsx              # landing única (hero, currículo e projetos)
│   ├── _components/          # seções da landing e componentes locais
│   └── artigos/[slug]/       # artigo público por link direto
├── components/
│   ├── providers/            # conteúdo localizado do D1
│   └── ui/                   # tema, marca, ícones e PWA
├── admin/                    # login, primeiro acesso e painel (inclui artigos)
├── api/admin/                # login, logout, conteúdo, artigos e histórico
├── layout.tsx                # shell, providers, metadata e JSON-LD
├── globals.css               # tema, estilos globais e tipografia dos artigos
├── manifest.ts               # manifesto PWA
├── sitemap.ts                # apenas a landing (artigos ficam fora)
└── robots.ts

messages/                     # rótulos de interface em PT, EN e ES
messages/content/             # traduções do conteúdo inicial em EN e ES
lib/
├── auth.ts                   # senha (PBKDF2), sessão e limite de tentativas
├── db.ts                     # binding D1
├── i18n.ts / messages.ts     # detecção de idioma e catálogos
├── markdown.tsx              # renderização segura de artigos em Markdown
├── resume-pdf.ts             # exportação do currículo em PDF
└── content/                  # tipos, carga inicial, localização, artigos e D1
migrations/                   # tabelas do D1 (conteúdo, admin e artigos)
public/                       # imagens, ícones e service worker
```

O conteúdo editorial fica no D1 e é editado em `/admin`. `lib/content/seed.json` é a carga inicial usada enquanto o banco está vazio; os textos de interface e as traduções do conteúdo inicial ficam em `messages/`. As páginas são renderizadas no Worker a cada visita, para refletir a edição na hora. O idioma vem do cabeçalho do navegador (`Accept-Language`) e é sincronizado no cliente, sem botão de escolha.

## Artigos

Os artigos são editados em `/admin` na aba **Artigos**. Cada artigo tem título, endereço próprio, resumo, conteúdo em Markdown, capa opcional, data e rascunho. Só artigos publicados respondem em `/artigos/<slug>/`; eles não aparecem na landing page, na navegação, no sitemap e recebem `noindex`.

## Como rodar

Requisitos: Node.js 20.9 ou superior.

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

Para gerar o build de produção:

```bash
npm run build
```

Para rodar o Worker com D1 local:

```bash
npm run db:migrate:local
npm run preview
```

## Deploy

O site é publicado na Cloudflare Workers. O passo a passo (D1, token de setup e `npm run deploy`) está em `docs/deploy-cloudflare.md`.

## Licença

Distribuído sob a licença MIT. Consulte [LICENSE](LICENSE).
