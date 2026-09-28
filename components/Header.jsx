// `Link` navega sem recarregar; `useLocation` informa a URL atual.
import { Link, useLocation } from 'react-router-dom'

// Estilos exclusivos do cabeçalho (CSS Module).
import styles from '../styles/components/Header.module.css'

/**
 * Cabeçalho das rotas PÚBLICAS — desde que a área logada ganhou `Sidebar`
 * própria, este componente só existe dentro de `PublicLayout`, então volta
 * a ser simples: marca + Início/Sobre + Entrar, sem menu hambúrguer (3 itens
 * cabem numa linha em qualquer largura, diferente dos 6 que o nav
 * autenticado tinha) e sem checar sessão (mesma escolha do `AuthHeader` do
 * Lythra — só esconde "Entrar" na própria página de login, não baseado em
 * `autenticado`; alguém logado visitando uma rota pública é uma exceção
 * rara demais pra justificar mais uma ramificação aqui).
 */
function Header() {
  // Extrai só o caminho da URL atual (ex.: "/login") do objeto de localização.
  const { pathname } = useLocation()

  return (
    // `<header>`: região semântica de cabeçalho.
    <header className={styles.header}>
      {/* Marca do app: clicar leva para a página inicial. */}
      <Link to="/" className={styles.marca}>
        ToDo List
      </Link>
      {/* `aria-label` diferencia esta navegação de outras na página (leitores de tela). */}
      <nav className={styles.nav} aria-label="Navegação principal">
        <Link to="/" className={styles.link}>
          Início
        </Link>
        <Link to="/sobre" className={styles.link}>
          Sobre
        </Link>
        {/* O botão "Entrar" some quando já estamos na página /login (seria um
         * link para o lugar onde a pessoa já está). */}
        {pathname !== '/login' ? (
          <Link to="/login" className={styles.entrar}>
            Entrar
          </Link>
        ) : null}
      </nav>
    </header>
  )
}

export { Header }
