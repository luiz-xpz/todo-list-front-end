// `Navigate` redireciona para outra URL; `Outlet` é o "buraco" onde o React
// Router desenha as rotas filhas (as páginas protegidas).
import { Navigate, Outlet } from 'react-router-dom'

// Lê a sessão atual (`autenticado`, `carregando`).
import { useAuth } from '../../context/AuthContext'

/** Guarda de rota — sem sessão, redireciona pra `/login`. Nó sem `path` em
 * `routeConfig.jsx`, protege qualquer `<Outlet />` aninhado abaixo dele.
 * Enquanto `carregando` (hidratação da sessão ainda em andamento), não
 * decide nada — evita mandar pra `/login` alguém que na verdade tem sessão,
 * só ainda não confirmada. */
function RequireAuth() {
  const { autenticado, carregando } = useAuth()

  // Ainda descobrindo se existe uma sessão salva: não renderiza nada por
  // enquanto (nem a página, nem o redirecionamento).
  if (carregando) {
    return null
  }

  // Confirmado que NÃO há sessão: manda para o login. `replace` troca a entrada
  // no histórico (o botão "voltar" não leva de novo à página protegida).
  if (!autenticado) {
    return <Navigate to="/login" replace />
  }

  // Sessão válida: deixa passar e desenha a rota filha (layout + página).
  return <Outlet />
}

export { RequireAuth }
