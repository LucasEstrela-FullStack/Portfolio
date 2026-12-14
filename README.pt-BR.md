<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&amp;color=0:0B1220,55:047857,100:34D399&amp;height=120&amp;section=header" width="100%" alt="">

# Portfólio de Lucas Estrela

**Projetos de software, IA aplicada e robótica.**

[![Ver portfólio](https://img.shields.io/badge/Ver_portf%C3%B3lio-047857?style=for-the-badge&logo=vercel&logoColor=white)](https://lucas-estrela.vercel.app/)
[![Next.js 16](https://img.shields.io/badge/Next.js_16-111827?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-1D4ED8?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![MIT](https://img.shields.io/badge/Licen%C3%A7a-MIT-6D28D9?style=for-the-badge)](LICENSE)

[English](README.md) · **Português (Brasil)**

[Projetos](#projetos) · [Como funciona](#como-funciona) · [Rodar localmente](#rodar) · [Verificações](#verificacoes) · [Publicação](#publicacao)

</div>

Meu portfólio de desenvolvimento full stack reúne projetos web e mobile, trabalhos de integração e automação e estudos de IA aplicada. O cabeçalho alterna entre a página equivalente em português ou inglês e permite escolher o tema claro ou escuro.

<a name="projetos"></a>

## 🚀 Projetos em destaque

| Projeto                                                                             | O que faz                                                                                    |
| ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| 🎟️ [CasarMT](https://lucas-estrela.vercel.app/projetos/casarmt)                     | Sistema em uso para inscrição em eventos e validação de entrada por QR Code.                 |
| 🎓 [ADIA Framework](https://github.com/LucasEstrela-FullStack/ADIA-Framework)       | Protótipo de pesquisa que ajusta o nível de ajuda de um tutor de álgebra com IA.             |
| 📄 [RAG Orchestration](https://github.com/LucasEstrela-FullStack/rag-orchestration) | Ferramenta local que responde perguntas sobre PDFs, cita páginas e repete etapas que falham. |

O [catálogo de projetos](https://lucas-estrela.vercel.app/projetos) também reúne trabalhos de hackathons, robótica e engenharia de software. Os estudos de caso trazem links para o código ou material de referência quando disponível.

Experiência, tecnologias, serviços e eventos ficam em páginas próprias. A página de contato tem links para WhatsApp, e-mail e LinkedIn. Em telas menores, a navegação usa uma barra inferior e um menu para os demais links.

<a name="como-funciona"></a>

## 🧩 Como funciona

O build do Next.js reúne o conteúdo tipado e a mídia local para gerar as páginas e os metadados de busca e compartilhamento.

```mermaid
flowchart TD
    accTitle: Como o portfólio é gerado
    accDescr: O Next.js usa o conteúdo e as imagens locais para gerar as páginas do site e seus metadados.
    CT["📝 Projetos, eventos e perfil"]:::source
    IM["🖼️ Fotos e capturas"]:::source
    NX["⚙️ Next.js App Router"]:::build
    WEB["🧭 Home, catálogo e estudos de caso"]:::page
    SEO["🔎 Sitemap, metadados e imagens sociais"]:::seo

    CT --> NX
    IM --> NX
    NX --> WEB
    NX --> SEO

    classDef source fill:#e0f2fe,stroke:#0369a1,color:#0c4a6e,stroke-width:2px;
    classDef build fill:#047857,stroke:#059669,color:#ffffff,stroke-width:2px;
    classDef page fill:#dcfce7,stroke:#15803d,color:#14532d,stroke-width:2px;
    classDef seo fill:#ede9fe,stroke:#7c3aed,color:#4c1d95,stroke-width:2px;
```

### 🧰 Tecnologias

- **Next.js (App Router), React e TypeScript**. O Next.js pré-renderiza as páginas de conteúdo no build. Os dados tipados em TypeScript alimentam a vitrine, o catálogo e os estudos de caso.
- **Tailwind CSS e CSS do projeto**. Utilitários dão suporte aos componentes, enquanto os estilos compartilhados definem cores e layout responsivo. A fonte Geist Mono é incluída no próprio projeto.
- **Lucide** fornece os ícones. As animações usam CSS e respeitam a preferência por movimento reduzido.
- **Vercel Web Analytics e Speed Insights**. A integração registra métricas de uso e desempenho quando o site roda no ambiente de produção da Vercel.

<a name="rodar"></a>

## 💻 Rodar localmente

Use Node.js 22.18 ou mais recente e npm.

```sh
git clone https://github.com/LucasEstrela-FullStack/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

<a name="verificacoes"></a>

### ✅ Verificar o projeto

```sh
npm run lint
npm run format:check
npm run build
```

Depois do build, use `npm start` para abrir a versão de produção localmente. Abra `/robots.txt` e `/sitemap.xml` para conferir as URLs que o site divulga aos buscadores.

## 📁 Onde editar

| Caminho               | O que contém                                                  |
| --------------------- | ------------------------------------------------------------- |
| `app/`                | Páginas, layout, imagens de compartilhamento e rotas de SEO   |
| `components/`         | Navegação, cards, galerias e componentes de interface         |
| `content/`            | Perfil, projetos, estudos de caso, eventos e certificações    |
| `lib/`                | Rotas compartilhadas, configuração da URL pública e metadados |
| `styles/` e `public/` | Estilos, imagens e outras mídias do site                      |

<a name="publicacao"></a>

## 🌐 Publicação

O endereço padrão é `https://lucas-estrela.vercel.app`. Para usar outro domínio, configure `NEXT_PUBLIC_SITE_URL` antes do build com a origem HTTPS, sem caminho. Essa URL é usada nos endereços canônicos, no sitemap de produção e nos metadados de compartilhamento.

As páginas em português mantêm os endereços originais. As páginas em inglês ficam em `/en`. As duas versões entram no sitemap e apontam uma para a outra com `hreflang`.

### Indexação no Google e no Bing

1. No **Google Search Console**, adicione uma propriedade de **prefixo do URL** com `https://lucas-estrela.vercel.app/`. Após publicar, selecione **Arquivo HTML**. O [arquivo de verificação](public/google1243b7d703ce882a.html) fica em `public/` e é servido na raiz do site. Se preferir usar a tag HTML, configure o valor de `content` em `GOOGLE_SITE_VERIFICATION` na Vercel. [Search Console](https://search.google.com/search-console) · [Métodos de verificação](https://support.google.com/webmasters/answer/9008080)
2. No **Bing Webmaster Tools**, importe a propriedade verificada do Google ou adicione o mesmo endereço diretamente. Se escolher a tag HTML do Bing, configure apenas o valor de `content` de `msvalidate.01` em `BING_SITE_VERIFICATION`, também em **Production**. [Bing Webmaster Tools](https://www.bing.com/webmasters/)
3. Faça um deploy de produção após atualizar as variáveis. Conclua a verificação no painel e envie [sitemap.xml](https://lucas-estrela.vercel.app/sitemap.xml) nos dois serviços. No Google, use **Inspeção de URL** para conferir a home, a página de serviços e os cases mais importantes. No Bing, use **URL Inspection** para verificar as mesmas páginas. [Sitemaps no Search Console](https://support.google.com/webmasters/answer/7451001)
4. Acompanhe **Indexação** e **Desempenho** no Google e **Site Explorer** e **Search Performance** no Bing. Use consultas como “Lucas Estrela”, “desenvolvedor full stack em Cuiabá” e “desenvolvimento de sistemas em Cuiabá” para avaliar quais páginas aparecem e recebem cliques.

As variáveis são opcionais para servir o site e só são necessárias quando você escolhe a verificação por meta tag. Se o endereço mudar, use o mesmo domínio no deploy, nas propriedades e no sitemap. Use [.env.example](.env.example) como referência.

## 📜 Licença

[MIT](LICENSE).
