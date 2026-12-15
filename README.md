# Arena Sunset — Beach Sports Club

SPA de apresentação da arena, cadastro de clientes e condições climáticas, construída com
**React + Vite** e **React Router** (`createBrowserRouter` + `RouterProvider` + `Outlet`).

## Stack

- React 19 + Vite
- React Router 7
- Axios
- CSS puro (variáveis em `src/index.css`)
- API [Open-Meteo](https://open-meteo.com/) (gratuita, sem chave)

## Como rodar

```bash
npm install
npm run dev      # ambiente de desenvolvimento
npm run build    # build de produção em dist/
npm run preview  # pré-visualiza o build
npm run lint     # ESLint
```

## Rotas

| Rota        | Página                                              |
| ----------- | --------------------------------------------------- |
| `/`         | Apresentação da arena (hero, modalidades, estrutura)|
| `/cadastro` | Cadastro de clientes com validação                  |
| `/clima`    | Condições climáticas e recomendação ao atleta       |
| `*`         | Página 404 com link para o início                   |

A navbar é fixa e usa `NavLink`/`Link`, sem recarregar a página. Os links de âncora
(`/#modalidades` e `/#estrutura`) são resolvidos pelo componente `ScrollToHash`.

## Estrutura

```
src/
  components/    # Navbar, Hero, Modalidades, Diferenciais, Footer e componentes comuns
  config/        # arena.js (coordenadas e dados da arena)
  data/          # conteúdo estático (modalidades, diferenciais)
  layouts/       # MainLayout (navbar + Outlet + footer)
  pages/         # Home, Cadastro, Clima, NaoEncontrado
  routes/        # definição das rotas
  services/      # api.js (axios) e clima.js (Open-Meteo)
  utils/         # clima.js (WMO) e recomendacaoClima.js (função pura)
```

O CSS é puro e fica ao lado de cada componente/página, reutilizando as variáveis de
`src/index.css`.

## Página de clima

- Coordenadas e cidade ficam em `src/config/arena.js`.
- A instância do axios fica em `src/services/api.js` (`baseURL` da Open-Meteo).
- `src/pages/Clima/Clima.jsx` usa `useEffect` + `async/await` + `try/catch/finally` e os
  estados `dados`, `carregando` e `erro`.
- A recomendação é calculada por `gerarRecomendacao()` em
  `src/utils/recomendacaoClima.js` (função pura, sem dependência de React).

## Deploy

O projeto já inclui a configuração de fallback da SPA:

- **Vercel**: `vercel.json` reescreve todas as rotas para `/index.html`.
- **Netlify**: `netlify.toml` + `public/_redirects` (`/* /index.html 200`).

Em ambos, publique a pasta `dist` gerada por `npm run build`.

> **GitHub Pages**: como o projeto usa `createBrowserRouter` (History API), o Pages
> retornaria 404 ao atualizar rotas internas. Nesse caso, use `HashRouter` ou configure
> `basename` com o nome do repositório e um fallback de 404.
