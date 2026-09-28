// `Link` navega entre rotas sem recarregar a página.
import { Link } from 'react-router-dom'
// Estilos exclusivos do rodapé (CSS Module).
import styles from '../styles/components/LandingFooter.module.css'

// Rodapé da Landing/páginas públicas: marca, links rápidos e créditos.
function LandingFooter() {
  return (
    // `<footer>`: região semântica de rodapé (leitores de tela a identificam).
    <footer className={styles.footer}>
      <span className={styles.marca}>ToDo List</span>
      <nav className={styles.nav}>
        <Link to="/" className={styles.link}>
          Início
        </Link>
        <Link to="/sobre" className={styles.link}>
          Sobre
        </Link>
        {/* Rota privada: quem não estiver logado é redirecionado ao login. */}
        <Link to="/tasks" className={styles.link}>
          Minhas tarefas
        </Link>
      </nav>
      <p className={styles.copyright}>
        Desenvolvido por Jeremias O Nunes — projeto de estudo em React.
      </p>
    </footer>
  )
}

export { LandingFooter }
