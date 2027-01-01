# Catálogo Banco Imobiliário

PWA pessoal com 22 propriedades, 6 companhias e 32 cartas Sorte-Revés. Interface em HTML, CSS, SVG e JavaScript, sem dependências externas e sem banco de dados.

## Cloudflare Pages
- Framework preset: None
- Branch de produção: `main`
- Branch de preview: `preview`
- Deploy automático de produção: habilitado
- Preview deployments: habilitar a branch `preview` (ou todas as branches não produtivas)
- Build command: (vazio)
- Build output directory: public

O conteúdo da pasta public é publicado diretamente. O service worker disponibiliza o catálogo offline depois do primeiro acesso online e da preparação do cache. Para alterar o catálogo, atualize os arquivos e incremente a versão do cache em public/sw.js a cada nova versão. Se alterar pwa.js, atualize também o parâmetro de versão no HTML e na lista do service worker.

A diretiva noindex desestimula indexação em buscadores, mas não é controle de acesso. A visibilidade do repositório não controla a visibilidade do site Pages.

## Fluxo de aprovação

1. Trabalhar exclusivamente na branch `preview`.
2. Abrir PR com base `main` e head `preview`.
3. Aguardar o deploy automático de Preview e conferir a URL apresentada pelo Cloudflare. Se a prévia não for criada, verificar Settings > Build > Branch control / Preview deployments no dashboard.
4. Revisar a prévia e aguardar aprovação explícita do usuário.
5. Fazer merge em `main` apenas quando a revisão estiver concluída e o deploy de Preview estiver bem-sucedido.
6. Confirmar o deploy automático no endereço de produção https://catalogo-bim.pages.dev. Sincronizar `preview` com `main` sem criar ou apagar branches.

Não instalar o PWA de Preview como se fosse o aplicativo de produção: cada origem possui seu próprio cache e instalação. O site de produção continua intocado durante a etapa de revisão.

