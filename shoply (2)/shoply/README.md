# Shoply — loja virtual (Ionic + Angular Standalone)

App de loja virtual que consome a API pública [DummyJSON](https://dummyjson.com/docs/products).

## Como rodar

Precisa de Node.js (versão 22 ou LTS) e **internet** (a API é online).

```bash
npm install
npm start          # abre em http://localhost:4200
```

Dica: no Chrome, `F12` e o ícone de celular mostram o app em modo mobile.

## Requisitos: o que faz, onde está no código, onde ver em tela

| Requisito (pontos) | O que faz no projeto | Onde está no código | Onde ver em tela |
|---|---|---|---|
| **4 páginas** (1) | Home, Produtos, Detalhe e Carrinho, todas com Ionic UI | `src/app/pages/*` e `src/app/app.routes.ts` | Navegar pelo app: botão "Ver produtos", cards, ícone do carrinho |
| **API com 3+ GET** (0,5) | Busca produtos, categorias, detalhe, produtos por categoria e busca por texto | `src/app/services/product.service.ts` (5 GET) | Home (categorias e destaques), Produtos (busca e filtro), Detalhe |
| **2 pipes builtin** (0,5) | `uppercase` deixa o texto em maiúsculas; `number` formata números em pt-BR (ex.: 4,6) | `product-card.component.ts` (categoria em maiúsculas) e `detalhe.page.html` (marca, nota e % de desconto) | Card: categoria em maiúsculas. Detalhe: marca, nota "4,6" e "-15%" |
| **2 pipes personalizados** (0,5) | `discount` aplica o desconto ao preço; `brl` formata em reais. Extras: `stars`, `truncate`, `categoria` | `src/app/pipes/*.pipe.ts` | Preços nos cards, no detalhe e no carrinho; estrelas nos cards |
| **2 services** (1 cada) | `ProductService` usa o HttpClient; `CartService` guarda o carrinho (signals + localStorage) | `src/app/services/` | Produtos carregando da API; contador do carrinho no topo |
| **2 diretivas personalizadas** (0,5) | `appHoverLift` levanta o card ao passar o mouse; `appStockBadge` pinta o estoque (verde, laranja, vermelho) | `src/app/directives/` (usam `@HostListener` e `@HostBinding`) | Passar o mouse num card; cor do texto "N em estoque" |
| **`@if`** (0,5) | Mostra loading, erro, vazio, desconto e botão de limpar | `*.page.html` e `product-card.component.ts` | Recarregar a lista (spinner); buscar algo inexistente; carrinho vazio |
| **`@for`** (0,5) | Repete categorias, cards, miniaturas e itens do carrinho | `*.page.html` | Lista de produtos, chips de categoria, itens do carrinho |
| **Extra: parâmetro por rota** (1) | Clicar num card abre `/produto/:id` com o detalhe daquele produto | `app.routes.ts`, `product-card.component.ts` (`routerLink`) e `detalhe.page.ts` (`id = input.required`) | Clicar num produto e ver o número na barra de endereço. Também há `?categoria=` na lista |

## Sugestão de divisão (todos precisam ter uma parte)

| Integrante | Responsável por | Arquivos principais |
|---|---|---|
| 1 | 4 páginas + rotas/navegação | `pages/`, `app.routes.ts` |
| 2 | API (3+ GET) + `ProductService` | `product.service.ts`, `models/` |
| 3 | `CartService` + página Carrinho | `cart.service.ts`, `pages/carrinho/` |
| 4 | Pipes (builtin e personalizados) | `pipes/`, uso nos templates |
| 5 | Diretivas personalizadas | `directives/` |
| 6 | `@if` / `@for` + rota com parâmetro (extra) | `*.page.html`, `detalhe.page.ts` |

Com 5 pessoas, juntem os integrantes 4 e 5. Cada um deve saber explicar a sua parte nas 3 vertentes acima.

## Entrega

- GitHub: `git init`, `git add .`, `git commit`, `git push` (o `.gitignore` já exclui `node_modules`).
- Teams: o `.zip` do projeto, sem a pasta `node_modules`.
