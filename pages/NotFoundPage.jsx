// `Link` navega sem recarregar a página.
import { Link } from 'react-router-dom'
import { Card } from '../components/Card'
// Reaproveita as CLASSES do botão para o link ter a aparência de um botão.
import buttonStyles from '../styles/components/Button.module.css'
// Estilos exclusivos desta página (CSS Module).
import styles from '../styles/pages/NotFoundPage.module.css'

// Página 404: aparece quando a URL digitada não corresponde a nenhuma rota
// (é a rota `*` do `routeConfig.jsx`).
function NotFoundPage() {
  return (
    <div className={styles.wrapper}>
      <Card className={styles.card}>
        {/* O "404" grande é decorativo; o título abaixo é o que descreve o erro. */}
        <span className={styles.codigo}>404</span>
        <h1 className={styles.titulo}>Página não encontrada</h1>
        <p className={styles.descricao}>A página que você procura não existe ou foi movida.</p>
        {/* Link com cara de botão (classe base + variante + tamanho). */}
        <Link to="/" className={`${buttonStyles.button} ${buttonStyles.primary} ${buttonStyles.md}`}>
          Voltar para o início
        </Link>
      </Card>
    </div>
  )
}

export { NotFoundPage }
