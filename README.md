<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&amp;color=0:0B1220,55:047857,100:34D399&amp;height=120&amp;section=header" width="100%" alt="">

# Lucas Estrela's portfolio

**Software projects, applied AI, and robotics.**

[![Live portfolio](https://img.shields.io/badge/Live_portfolio-047857?style=for-the-badge&logo=vercel&logoColor=white)](https://lucas-estrela.vercel.app/)
[![Next.js 16](https://img.shields.io/badge/Next.js_16-111827?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-1D4ED8?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![MIT](https://img.shields.io/badge/License-MIT-6D28D9?style=for-the-badge)](LICENSE)

**English** · [Português (Brasil)](README.pt-BR.md)

[Projects](#projects) · [How it works](#architecture) · [Run locally](#run) · [Checks](#checks) · [Deployment](#deployment)

</div>

This is my portfolio as a full-stack developer based in Cuiabá, Brazil. It brings together my work on web and mobile applications, system integrations, automation, and applied AI. The site is available in Brazilian Portuguese and English. The header switches to the equivalent page in the other language and lets visitors choose a light or dark theme.

<a name="projects"></a>

## 🚀 Featured projects

The home page highlights three projects that show different kinds of work:

| Project                                                                             | What it does                                                                                               |
| ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 🎟️ [CasarMT](https://lucas-estrela.vercel.app/projetos/casarmt)                     | A system used for event registration and QR code check-in.                                                 |
| 🎓 [ADIA Framework](https://github.com/LucasEstrela-FullStack/ADIA-Framework)       | A research prototype that adjusts how much help an AI tutor gives during algebra practice.                 |
| 📄 [RAG Orchestration](https://github.com/LucasEstrela-FullStack/rag-orchestration) | A local tool that answers questions about PDFs, cites source pages, and retries failed steps individually. |

The [project catalog](https://lucas-estrela.vercel.app/projetos) also covers hackathons, robotics, and engineering experiments. Case studies link to source code or public event coverage where available. Other pages cover my experience, education, certifications, and ways to get in touch.

<a name="architecture"></a>

## 🧩 How it works

The Next.js build combines typed content and local media into pages and generates the site's search and sharing metadata.

```mermaid
flowchart TD
    accTitle: How the portfolio is built
    accDescr: Project content and local images go into Next.js, which generates the site pages and their metadata.
    CT["📝 Projects, events, and profile"]:::source
    IM["🖼️ Photos and screenshots"]:::source
    NX["⚙️ Next.js App Router"]:::build
    WEB["🧭 Home, project catalog, and case studies"]:::page
    SEO["🔎 Sitemap, metadata, and social images"]:::seo

    CT --> NX
    IM --> NX
    NX --> WEB
    NX --> SEO

    classDef source fill:#e0f2fe,stroke:#0369a1,color:#0c4a6e,stroke-width:2px;
    classDef build fill:#047857,stroke:#059669,color:#ffffff,stroke-width:2px;
    classDef page fill:#dcfce7,stroke:#15803d,color:#14532d,stroke-width:2px;
    classDef seo fill:#ede9fe,stroke:#7c3aed,color:#4c1d95,stroke-width:2px;
```

### 🧰 Technology

| Technology                          | What it does here                                                                                                          |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Next.js App Router and React        | Render pages, generate individual project routes from the case studies, and produce the sitemap and social previews.       |
| TypeScript                          | Defines the shape of project, event, and certification content used by the pages.                                          |
| Tailwind CSS and shared CSS         | Style the responsive layout, navigation, and components. The site uses a locally bundled Geist Mono font and Lucide icons. |
| Vercel Analytics and Speed Insights | Collect traffic and performance data on the production deployment.                                                         |

Content lives in typed files alongside the application, so adding a project or updating an event can be reviewed as a regular code change. Visitors can contact me directly by WhatsApp, email, or LinkedIn.

<a name="run"></a>

## 💻 Run locally

Use Node.js **22.18 or newer** and npm.

```sh
git clone https://github.com/LucasEstrela-FullStack/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The site can run locally with its default configuration. See [`.env.example`](.env.example) for the available deployment settings.

<a name="checks"></a>

### ✅ Check a change

```sh
npm run lint
npm run format:check
npm run build
```

Run `npm start` after building to preview the production output locally. Open `/robots.txt` and `/sitemap.xml` to check which URLs are published for search engines.

## 📁 Repository layout

| Directory                    | What you'll find                                            |
| ---------------------------- | ----------------------------------------------------------- |
| [`app/`](app/)               | Pages, metadata routes, and the shared layout.              |
| [`components/`](components/) | Navigation, project cards, galleries, and shared UI.        |
| [`content/`](content/)       | Profile details, project cases, events, and certifications. |
| [`lib/`](lib/)               | Site URL, route definitions, metadata, and utilities.       |
| [`public/`](public/)         | Portraits, event photos, and project screenshots.           |
| [`styles/`](styles/)         | Design tokens and shared responsive styles.                 |

<a name="deployment"></a>

## 🌐 Deployment and search

The portfolio is deployed on Vercel. The current public origin is the default. Set `NEXT_PUBLIC_SITE_URL` to an HTTPS origin with no path if the deployment moves to a custom domain. Google and Bing site verification values are optional.

Portuguese uses the original addresses, and English lives under `/en`. Each indexable page has its own canonical URL and links to its translated counterpart through `hreflang`. The sitemap lists both languages. Vercel preview deployments are marked `noindex`.

The [Google verification file](public/google1243b7d703ce882a.html) is served from the site root. After deploying, use the **HTML file** method in Google Search Console. For HTML meta tag verification, set `GOOGLE_SITE_VERIFICATION` or `BING_SITE_VERIFICATION` to the tag's `content` value in Vercel Production and redeploy. See the [Portuguese setup walkthrough](README.pt-BR.md#publicacao).

## 📜 License

The source code is available under the [MIT License](LICENSE).
