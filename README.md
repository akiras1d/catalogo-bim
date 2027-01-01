# Catálogo BIM

Repositório de arquivos, processos, imagens e guias de uso do catálogo pessoal de títulos de posse e cartas de evento do jogo de tabuleiro **Banco Imobiliário**.

Este README funciona como documento de contexto técnico do projeto (`context.md`): registra o propósito, as decisões de arquitetura, a estrutura do código e as convenções que devem ser preservadas em futuras implementações.

## 1. Objetivo

Disponibilizar um catálogo interativo, responsivo e instalável como PWA, destinado à consulta dos títulos de posse e cartas Sorte-Revés do exemplar físico do usuário durante as partidas.

- 28 títulos: 22 propriedades e 6 companhias.
- 32 cartas Sorte-Revés: 16 de sorte, 15 de revés e 1 mista. 60 registros no total.
- Propriedades agrupadas em oito categorias cromáticas.
- Frente e verso de cada título, com animação de rotação horizontal (flip).
- Menu principal independente, com Títulos de posse e Sorte-Revés. Cada seção possui indicadores clicáveis e busca próprios.
- Pesquisa por nome, grupo ou número e filtros por classe; nas cartas de evento, busca também por situação e tipo.
- Instalação no celular ou computador e consulta offline após a preparação do cache.

O projeto é um catálogo pessoal de referência, não uma implementação digital do jogo.

## 2. Stack tecnológica

| Camada | Tecnologia | Responsabilidade |
| --- | --- | --- |
| Estrutura | HTML5 | Página, semântica e acessibilidade |
| Apresentação | CSS3 | Layout responsivo, tipografia, paleta e transições 3D |
| Lógica | JavaScript (Vanilla JS) | Dados, renderização, pesquisa, filtros e eventos |
| Cards | SVG inline | Frente, verso, textos, valores e componentes vetoriais |
| Ilustrações | WebP | Imagens externas com transparência incorporadas às cartas |
| Fontes | TTF local | Inter, Space e Playfair |
| PWA | Web App Manifest | Identidade, ícones e modo standalone |
| Offline | Service Worker + Cache API | Pré-cache dos recursos, consulta sem internet e atualização |
| Versionamento | Git / GitHub | Histórico, colaboração e commits |
| Hospedagem | Cloudflare Pages | Distribuição estática por HTTPS e deploy via Git |
| Persistência futura (opcional) | Cloudflare D1 + Pages Functions | Dados editáveis e sincronização, caso sejam necessários |

**Princípio:** manter a arquitetura estática, simples e sem dependências externas enquanto atende ao escopo. Não há framework, gerenciador de pacotes, etapa de build, API ou banco de dados no estado atual.

Python pode ser utilizado apenas como servidor HTTP para testes locais; não é uma dependência em produção.

## 3. Arquitetura

```mermaid
flowchart TD
  A["GitHub · main"] --> B["Cloudflare Pages · deploy estático"]
  B --> C["Navegador / PWA"]
  C --> D["index.html · HTML, CSS, JS e SVG"]
  C --> E["manifest.webmanifest"]
  C --> F["pwa.js · instalação"]
  C --> G["sw.js · service worker"]
  D --> H["assets/art · WebP"]
  D --> L["chance.js · cartas de evento"]
  L --> M["assets/chance · WebP"]
  D --> I["assets/fonts · TTF"]
  E --> J["icons · PNG"]
  G --> K["Cache API · uso offline"]
```

Cloudflare Pages hospeda o catálogo em https://catalogo-bim.pages.dev. O site já está acessível; a instalação, o funcionamento offline e a atualização devem ser validados a cada nova versão.

## 4. Estrutura do repositório

```text
catalogo-bim/
├── README.md                 # Contexto técnico e convenções
├── DEPLOY.md                 # Instruções de publicação
└── public/                   # Raiz de publicação
    ├── index.html            # Interface, CSS, dados e lógica dos cards
    ├── chance.js             # Dados e renderização SVG de Sorte-Revés
    ├── pwa.js                # Instalação e registro do service worker
    ├── sw.js                 # Cache, atualização e funcionamento offline
    ├── manifest.webmanifest  # Configuração do aplicativo
    ├── _headers              # Cabeçalhos HTTP para Cloudflare Pages
    ├── assets/
    │   ├── art/              # 14 ilustrações WebP
    │   ├── chance/           # 32 maquetes WebP numeradas 01–32
    │   └── fonts/            # 5 arquivos de fonte TTF
    └── icons/                # PNG de 192 px, 512 px e 512 px maskable
```

Não incluir arquivos privados de referência, credenciais, artefatos temporários ou outros conteúdos que não devam ser publicados em `public/`.

## 5. Modelo de dados

Os registros estão definidos na constante `data` em `public/index.html`. As funções `property()` e `company()` constroem os objetos do catálogo. `groupsConfig` centraliza as cores e `ART_DATA` mapeia as ilustrações.

### Campos comuns

| Campo | Descrição |
| --- | --- |
| `id` | Número original do título |
| `name` / `lines` | Nome completo e linhas do título |
| `class` | `property` ou `company` |
| `group` | Grupo cromático ou Companhias |
| `art` | Chave da ilustração em `ART_DATA` |
| `purchase` | Valor de aquisição no tabuleiro |
| `mortgage` | Valor da hipoteca indicado no verso |
| `color`, `from`, `to`, `accent` | Cores derivadas de `groupsConfig` |

### Campos específicos

| Classe | Campos |
| --- | --- |
| Propriedade | `rents` (sem construções, 1–4 casas e hotel), `construction` (custo de casa/hotel), `uncertain` (dado a confirmar) |
| Companhia | `multiplier` (valor multiplicado pela soma dos dados) |

**Convenção monetária:** os valores são armazenados em milhares da moeda do jogo. A função `money()` multiplica por 1.000 e formata em pt-BR. Não confundir aquisição com hipoteca: a inscrição da frente das cartas físicas representa a aquisição, enquanto a hipoteca é registrada no verso.

**Integridade dos dados:** utilizar as informações fornecidas pelo usuário, não inferir valores pelas relações usuais de outros jogos ou edições. O campo `uncertain` sinaliza informações que ainda exigem confirmação (por exemplo, o custo de uma casa na Av. do Contorno, cuja carta está danificada).

### Cartas Sorte-Revés

Os registros de evento ficam em `public/chance.js` (`chanceData`), ordenados por número original de 1 a 32. O identificador de uma carta de evento é independente dos títulos de posse. Os campos `type` (sorte, reves, mista), `kind` (money, strategic, action, mixed), `name`, `lines`, `value` (em milhares), `each`, `usage`, `negotiable`, `action` e `uncertain` representam as situações e regras resumidas para consulta.

- As cartas 5 e 13 são benefícios estratégicos (negociável e não negociável, respectivamente).
- As cartas 6 e 12 são ações imediatas, sem quantia monetária.
- A carta 25 é mista: soma par dos dados da jogada rende $ 100.000; soma ímpar custa $ 100.000.
- As cartas 2 e 4 rendem $ 50.000 de cada jogador.
- Carta 20: $ 60.000 é o valor provisório adotado pelo usuário, ainda não confirmado; manter a indicação de pendência até a verificação.

## 6. Diretrizes de interface

- **Propriedades:** identificação por faixa cromática, ilustração arquitetônica e destaque para o valor de aquisição.
- **Companhias:** composição com estética financeira, identidade visual azul e destaque para a atividade econômica.
- **Frente:** nome, número, grupo ou classe, ilustração e aquisição.
- **Verso:** valores de aluguel e construções nas propriedades; cálculo dos lucros nas companhias; hipoteca e aquisição.
- **Navegação:** menu principal em uma faixa separada sob o cabeçalho; os indicadores Todos (28), Propriedades (22) e Companhias (6) aparecem somente em Títulos de posse; as cartas de evento têm seus próprios indicadores. As seleções de categoria são independentes, e a busca é limpa ao trocar de seção.
- **Sorte-Revés:** seção separada com filtros Todas, Sorte, Revés e Mista, ordenação numérica e maquete 3D WebP transparente por situação. Estética financeira com grade sutil, verde para sorte, vinho para revés e divisão cromática para a carta mista. O rodapé indica valor, ação imediata ou utilização e negociação. O verso informativo é exibido inicialmente para consulta rápida; toque, clique ou Enter alternam com a frente comum original do catálogo. Escape retorna às informações.
- **Interação dos títulos:** animação de flip horizontal em CSS, com hover quando disponível, foco por teclado e clique/toque. A tecla Escape retorna o card à frente.
- **PWA:** botão circular flutuante com ícone SVG no canto inferior direito. Oferece o prompt nativo quando disponível e instruções alternativas nos demais navegadores; fica oculto quando a aplicação está instalada em modo standalone.
- **Tema:** botão circular flutuante no canto superior direito com sol/lua. O tema inicial segue a preferência do sistema; a escolha manual é persistida em `localStorage` (chave `catalogo-bim-theme`). A troca afeta a interface, não a paleta interna dos SVGs. As cores transitam em 440 ms; o ícone usa um disco SVG, máscara de eclipse e raios animados em 560 ms, com alternativa sem movimento quando o sistema solicita redução de animações.
- **Toque nos cards:** o realce nativo do navegador é transparente (`-webkit-tap-highlight-color: transparent`); manter o contorno de `:focus-visible` para navegação por teclado.
- **Acessibilidade:** preservar rótulos acessíveis, operabilidade por teclado, estados de foco e legibilidade em telas pequenas.

A estrutura das cartas deve permanecer em SVG inline: textos, valores e formas são vetoriais, não sobreposições de blocos HTML sobre uma imagem rasterizada. As ilustrações WebP são integradas ao SVG como recursos externos.

### Grupos cromáticos

| Grupo | Cor principal |
| --- | --- |
| Verde-oliva | `#819e35` |
| Vermelho | `#e34b58` |
| Roxo | `#9271dc` |
| Rosa | `#d5448b` |
| Vinho | `#a35a90` |
| Verde | `#24ad78` |
| Laranja | `#ec8a43` |
| Amarelo | `#e4b644` |
| Companhias | `#57a9e0` |

## 7. Publicação e testes locais

### Cloudflare Pages

| Configuração | Valor |
| --- | --- |
| Nome sugerido do projeto | `catalogo-bim` |
| Repositório | `akiras1d/catalogo-bim` |
| Branch de produção | `main` |
| Framework preset | None |
| Build command | Vazio |
| Build output directory | `public` |

Consulte [DEPLOY.md](DEPLOY.md) para os detalhes de publicação e atualização.

### Fluxo obrigatório de desenvolvimento e publicação

O repositório possui somente duas branches permanentes:

| Branch | Ambiente no Cloudflare Pages | Finalidade |
| --- | --- | --- |
| `preview` | Preview | Desenvolvimento, testes e revisão |
| `main` | Production | Versão estável, aprovada pelo usuário |

Para cada alteração:

1. Antes de iniciar uma nova etapa, sincronizar `preview` com `main`, sem sobrescrever alterações pendentes.
2. Implementar e testar as mudanças em `preview`. Quando houver alteração do site, incrementar a versão do cache do PWA.
3. Abrir ou atualizar uma Pull Request de `preview` para `main`. Não fazer commits diretos em `main`.
4. Aguardar o deploy de Preview do Cloudflare Pages; disponibilizar o endereço real da prévia e verificar o resultado.
5. Apresentar a PR, os testes e as limitações ao usuário. Aguardar revisão e aprovação explícita antes de promover a versão.
6. Somente após aprovação, realizar o merge da PR em `main`. Preferir merge commit para preservar a ancestralidade das duas branches.
7. Confirmar o deploy automático de Production e sincronizar `preview` por fast-forward com a `main`. Não excluir as branches permanentes.

Enquanto a PR estiver em revisão, as correções serão feitas na mesma branch `preview`, produzindo uma nova versão da prévia. Não habilitar auto-merge nem promover alterações sem aprovação. Se o deploy ou os testes falharem, manter a PR aberta e corrigir na `preview`.

As regras acima estabelecem o processo de trabalho; a proteção técnica da branch `main` no GitHub pode ser configurada separadamente, conforme o plano e as permissões disponíveis.

### Servidor HTTP local (opcional)

A partir da raiz do repositório:

```bash
python -m http.server 8765 --directory public
```

Abra `http://127.0.0.1:8765/` no navegador. Evite abrir o HTML diretamente por `file://` ao testar a instalação e o cache.

## 8. Estratégia de cache e atualização

O service worker atual utiliza o cache `catalogo-pessoal-bi-v8` e pré-armazena a página inicial, o manifesto, o script de instalação, os ícones, as imagens e as fontes locais.

- Navegação: tenta buscar a versão online e utiliza a página armazenada quando a rede não estiver disponível.
- Recursos pré-cacheados: são servidos preferencialmente do cache.
- Ativação: caches antigos com o mesmo prefixo são removidos.
- A primeira abertura deve ocorrer online e o cache precisa ser concluído antes da consulta offline.

Ao alterar conteúdo, estilos ou recursos, incrementar a versão em `sw.js`. Ao modificar `pwa.js`, manter coerentes o parâmetro de versão no HTML e a URL correspondente na lista do service worker. Atualizar a lista de recursos quando forem adicionados, renomeados ou removidos arquivos.

## 9. Persistência, segurança e privacidade

- O repositório GitHub é privado. Isso não torna automaticamente o endereço de produção do Cloudflare Pages privado.
- `X-Robots-Tag: noindex, nofollow` orienta mecanismos de busca, mas não restringe acesso.
- Não armazenar segredos no HTML, nos scripts do navegador, nos recursos estáticos ou no Git.
- O catálogo é somente de consulta no estado atual; não há login, endpoints de escrita nem D1.
- Caso surja necessidade de edição persistente, favoritos sincronizados ou gestão de partidas, avaliar Cloudflare D1 e Pages Functions. Operações privadas ou de escrita exigirão controle de acesso apropriado.

## 10. Checklist para futuras alterações

- [ ] Ler este README e verificar a versão atual do código antes de alterar.
- [ ] Preservar a identidade visual, a separação entre propriedades e companhias e os dados confirmados.
- [ ] Verificar os 28 títulos (22 propriedades e 6 companhias), as 32 cartas Sorte-Revés, a busca, os filtros e a pendência da carta 20.
- [ ] Testar frente e verso por clique, toque, hover e teclado; verificar a responsividade.
- [ ] Conferir caminhos dos recursos, manifesto, ícones e atualização de cache.
- [ ] Testar instalação, primeira abertura online e reabertura offline em navegador compatível.
- [ ] Verificar deploy de Preview e obter aprovação explícita da PR antes do merge em `main`.
- [ ] Confirmar o deploy de Production e sincronizar `preview` após o merge.
- [ ] Atualizar este documento quando houver mudanças relevantes na arquitetura ou nas convenções.

Este documento descreve a implementação atual e as decisões acordadas. Extensões futuras devem ser tratadas como propostas, não como funcionalidades já implementadas.


