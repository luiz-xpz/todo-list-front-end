// `RouterProvider` entrega o roteador para a árvore React; `createBrowserRouter`
// cria esse roteador usando a API de histórico do navegador (URLs "limpas",
// sem `#`, como `/tasks` em vez de `/#/tasks`).
import { RouterProvider, createBrowserRouter } from 'react-router-dom'

// A árvore de rotas (URL → página), definida como um array de dados.
import { routeConfig } from './routeConfig'

// Criado uma única vez, fora do componente — recriar a cada render perderia
// estado do roteador (mesmo cuidado de qualquer valor "caro" em React).
const router = createBrowserRouter(routeConfig)

// Componente fino: só liga o roteador à aplicação. Toda a lógica de "qual
// página aparece em qual URL" está em `routeConfig.jsx`.
function AppRoutes() {
  return <RouterProvider router={router} />
}

export { AppRoutes }
