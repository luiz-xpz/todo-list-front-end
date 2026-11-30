// Layouts ("molduras") que envolvem as páginas de cada ramo de rotas.
import { AuthenticatedLayout } from '../components/AuthenticatedLayout'
import { PublicLayout } from '../components/PublicLayout'
// Tela mostrada quando qualquer componente de uma rota lança um erro.
import { RouteErrorBoundary } from '../components/RouteErrorBoundary'
// Páginas — cada uma é o conteúdo principal de uma URL.
import { AnalyticsPage } from '../pages/AnalyticsPage'
import { CadastroPage } from '../pages/CadastroPage'
import { DashboardPage } from '../pages/DashboardPage'
import { LandingPage } from '../pages/LandingPage'
import { LoginPage } from '../pages/LoginPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { RecuperarSenhaPage } from '../pages/RecuperarSenhaPage'
import { RedefinirSenhaPage } from '../pages/RedefinirSenhaPage'
import { SobrePage } from '../pages/SobrePage'
import { TasksPage } from '../pages/TasksPage'
// Guarda que só deixa passar quem está logado.
import { RequireAuth } from './guards/RequireAuth'

/**
 * Árvore de rotas como DADO (array) — cada Fase adiciona a própria rota
 * quando a página correspondente é de fato construída, nunca antes.
 *
 * Dois RAMOS de topo, mesma estrutura do Lythra (`routes/routeConfig.jsx`
 * de lá): um público (`PublicLayout` — `Header`) e um autenticado
 * (`RequireAuth` → `AuthenticatedLayout` — `Sidebar`), cada um com o próprio
 * `errorElement` (não há ancestral comum entre os dois pra herdar de um só
 * lugar). Até esta fase existia um único `AppLayout` pra tudo — só passou a
 * valer a pena separar quando a área logada ganhou uma navegação
 * (`Sidebar`) visualmente diferente da pública (`Header`), não antes.
 *
 * `*` (pega-tudo) mora no ramo PÚBLICO, não no autenticado — igual ao
 * Lythra: uma URL inexistente cai no 404 com o `Header` público, mesmo se
 * quem visitou está logado (não há como saber, antes de casar a rota, que
 * "/alguma-coisa-errada" seria uma tentativa de rota autenticada).
 */
const routeConfig = [
  // ---- Ramo PÚBLICO: qualquer pessoa acessa, logada ou não ----
  {
    // Sem `path`: este objeto é só uma "casca" (layout) — ele não tem URL
    // própria, apenas envolve as rotas filhas com o Header + rodapé.
    element: <PublicLayout />,
    // Se algo der erro em qualquer filha, mostra a tela amigável de erro.
    errorElement: <RouteErrorBoundary />,
    children: [
      { path: '/', element: <LandingPage /> },
      { path: '/login', element: <LoginPage /> },
      { path: '/cadastro', element: <CadastroPage /> },
      { path: '/recuperar-senha', element: <RecuperarSenhaPage /> },
      { path: '/redefinir-senha', element: <RedefinirSenhaPage /> },
      { path: '/sobre', element: <SobrePage /> },
      // `*` casa com QUALQUER URL que nenhuma rota acima reconheceu → 404.
      { path: '*', element: <NotFoundPage /> },
    ],
  },

  // ---- Ramo PRIVADO: só quem está logado ----
  {
    // Guarda sem `path`: toda rota dentro dele passa antes pela pergunta
    // "essa pessoa está logada?". Se não estiver, vai para /login.
    element: <RequireAuth />,
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        // Segunda casca (layout com Sidebar) aninhada dentro da guarda.
        element: <AuthenticatedLayout />,
        children: [
          { path: '/dashboard', element: <DashboardPage /> },
          { path: '/tasks', element: <TasksPage /> },
          { path: '/analytics', element: <AnalyticsPage /> },
        ],
      },
    ],
  },
]

export { routeConfig }
