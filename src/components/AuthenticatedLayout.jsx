// `Outlet` é o "buraco" onde o React Router desenha a página da rota ativa
// (Dashboard, Tarefas ou Analytics).
import { Outlet } from 'react-router-dom'

// Menu de navegação da área logada.
import { Sidebar } from './Sidebar'
// Estilos exclusivos deste layout (CSS Module).
import styles from '../styles/components/AuthenticatedLayout.module.css'

/**
 * "Casca" da área logada — substitui `AppLayout` (agora `PublicLayout`) só
 * pras rotas atrás de `RequireAuth`, mesmo papel do `ReaderLayout` do
 * Lythra. Renderiza `Sidebar` uma vez, `<Outlet />` recebe a página ativa
 * (`DashboardPage`/`TasksPage`/`AnalyticsPage`).
 *
 * Link "Pular para o conteúdo" duplicado de `PublicLayout` (não
 * compartilhado — são duas árvores de DOM diferentes) — mesmo motivo lá:
 * primeiro elemento focável da página, deixa quem navega só por teclado
 * pular a navegação sem precisar Tab por ela toda vez.
 */
function AuthenticatedLayout() {
  return (
    // Container geral: no celular empilha (conteúdo + menu embaixo); a partir
    // do tablet vira duas colunas (menu à esquerda, conteúdo à direita).
    <div className={styles.wrapper}>
      {/* Link de acessibilidade: fica escondido até receber foco pelo teclado
       * (Tab) e leva direto ao `<main>`, pulando o menu. */}
      <a href="#conteudo-principal" className={styles.skipLink}>
        Pular para o conteúdo
      </a>
      {/* Menu lateral (desktop) / barra inferior (celular). */}
      <Sidebar />
      {/* `id` é o alvo do link acima. O `<main>` é a região principal da página. */}
      <main id="conteudo-principal" className={styles.content}>
        {/* Aqui entra a página da rota atual. */}
        <Outlet />
      </main>
    </div>
  )
}

export { AuthenticatedLayout }
