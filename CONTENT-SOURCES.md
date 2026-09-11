# Conteúdo do portfólio

Pesquisa realizada em 10/09/2026 a pedido de Lucas Estrela. Site ainda não publicado por esta tarefa.

## Fontes usadas

- https://github.com/LucasEstrela-FullStack — consultado no navegador integrado. Nome Lucas Abreu Estrela; estudante de Engenharia de Software; formação técnica em Desenvolvimento de Sistemas; stack Full Stack e Mobile; experiência ERP com TOTVS Protheus/ADVPL/SQL; e-mail e links de redes sociais.
- https://github.com/LucasEstrela-FullStack/AirMetrics — protótipo React Native/Expo, mapas, comunidade e AQI simulado. Não descrever o indicador simulado como medição ambiental real. Projeto NASA Space Apps Challenge 2025.
- https://github.com/LucasEstrela-FullStack/AgroPulse — projeto de equipe do CopernicusLAC Panama Hackathon 2026; proposta de inteligência agrícola com dados geoespaciais. Não apresentar impacto esperado como resultado já medido.
- Let Me Ask: descrição pública dos repositórios fixados no GitHub. Links para repositórios backend e frontend disponíveis no perfil.
- https://www.linkedin.com/in/lucas-abreu-estrela/ — perfil profissional consultado no navegador integrado autenticado, autorizado pelo titular. Confirmados cargos e períodos: WCOGEO (ago/2026–atual), oneinsight (abr–jul/2026), Agro Amazônia (nov/2024–mar/2026), FIRST (out/2023–dez/2024); técnico concluído em 2024. O titular informou que cursa Engenharia de Software no UniSenai — Centro Universitário (2026–2030, em andamento). Segundo lugar no NASA Space Apps relatado pelo titular. Cloud apresentado como estudo. Nenhuma mensagem ou informação privada de conta foi incorporada.
- Instagram l_a.estrela: link associado ao próprio perfil GitHub. Nenhuma publicação pessoal foi reproduzida.

## Fontes acrescentadas em 11/09/2026

- Certificações e cursos: perfil do LinkedIn, com o link de cada credencial em `content/certifications.ts`.
- Eventos (HackStars, Sebrae Hacking, Hacker Hero e NASA Space Apps Challenge Cuiabá 2025): relatos e fotos das publicações do próprio Lucas no LinkedIn, com os links em `content/events.ts`. O ano identifica a edição, não uma data exata.
- Case CasarMT: relato público de Nerison Silva no LinkedIn, fonte dos resultados e das fotos em `content/casarmt.ts`. O fluxo de acesso informado não equivale a usuários únicos, inscrições ou vendas.
- NeuroHook, StreakFiT, Aparatus e DevRoast AI: contexto e capturas dos READMEs públicos, com os links em `content/project-details.ts`. As capturas estão copiadas em `public/projects/`.
- Retrato: fotografia do titular em `public/images/lucas-estrela.jpg`.

## Decisões editoriais

- Não usar dados dos autores dos dois sites de referência.
- Não reproduzir documentos de inscrição, identificadores, endereços particulares ou informações pessoais incidentais encontradas em buscas.
- Descrições pessoais são sínteses editoriais da apresentação pública, revisáveis pelo titular.
- Não utilizar métricas de usuários, clientes, receita, avaliação ou resultados sem evidência.
- Os cards de AirMetrics, AgroPulse e Let Me Ask usam capas tipográficas, não capturas de interfaces reais. As páginas de projeto usam capturas dos READMEs, com o link da fonte.
- Trajetória profissional e formação atualizadas a partir do LinkedIn. Certificações e retrato foram incluídos em 11/09/2026; as imagens dos certificados não foram reproduzidas.

## Desenvolvimento

Next.js App Router, React e TypeScript. Treze páginas estáticas, com navegação lateral no desktop e barra inferior com menu "Mais" no celular. Componentes e dados separados; fonte Geist Mono local, ícones Lucide e animações Motion com movimento reduzido. Contatos diretos, sem formulário fictício.

Para rodar: `npm run dev`. Para verificar: `npm run lint` e `npm run build`.

Definir NEXT_PUBLIC_SITE_URL com o domínio definitivo antes do deploy para canonical e sitemap. Não confundir links das referências com o endereço do portfólio de Lucas.
