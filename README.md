# Lucas Estrela · Portfólio

Portfólio pessoal em Next.js App Router, TypeScript e React. Visual inspirado na estrutura do portfólio de referência: fundo preto, fonte Geist Mono local, navegação lateral e acentos verdes.

## Desenvolvimento

```sh
npm install
npm run dev
```

## Verificação

```sh
npm run lint
npm run format:check
npm run build
```

## Organização

- `app/`: páginas, metadados e composição do layout.
- `components/layout/`: navegação e rodapé compartilhados.
- `components/projects/`: apresentação dos projetos.
- `components/ui/`: título de página e animação de entrada.
- `content/portfolio.ts`: dados pessoais, projetos, experiência e tecnologias.
- `styles/`: tokens, estrutura responsiva e estilos de conteúdo.
- `lib/metadata.ts`: metadados específicos de cada rota.

Páginas e conteúdo são Server Components. Apenas navegação animada e transição de entrada usam Client Components. Motion respeita a preferência por movimento reduzido. Conteúdo permanece visível sem JavaScript. Não há formulário que simula envio.

As capas são ilustrações editoriais, não capturas dos produtos. Fontes dos dados profissionais: `CONTENT-SOURCES.md`.

## Publicação e SEO

Defina `NEXT_PUBLIC_SITE_URL` com o domínio definitivo (por exemplo, `https://seu-dominio.com`) antes do build. Isso habilita canonical e sitemap para as seis páginas. O projeto inclui metadados por rota e dados estruturados Person. Nunca use o domínio do site de referência.

## Convenção de commits

Use `tipo(escopo): descrição`, por exemplo:

- `feat(portfolio): add project pages`
- `fix(navigation): correct mobile focus`
- `refactor(content): centralize profile data`
- `docs(readme): document local setup`

Prefira mudanças pequenas e coesas. Formate com `npm run format` antes de verificar e criar commits.
