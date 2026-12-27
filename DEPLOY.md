# Catálogo de títulos de posse

PWA pessoal com 22 propriedades e 6 companhias. Interface em HTML, CSS, SVG e JavaScript, sem dependências externas e sem banco de dados.

## Cloudflare Pages
- Framework preset: None
- Branch de produção: main
- Build command: (vazio)
- Build output directory: public

O conteúdo da pasta public é publicado diretamente. O service worker disponibiliza o catálogo offline depois do primeiro acesso online e da preparação do cache. Para alterar o catálogo, atualize os arquivos e incremente a versão do cache em public/sw.js a cada nova versão. Se alterar pwa.js, atualize também o parâmetro de versão no HTML e na lista do service worker.

A diretiva noindex desestimula indexação em buscadores, mas não é controle de acesso. A visibilidade do repositório não controla a visibilidade do site Pages.
