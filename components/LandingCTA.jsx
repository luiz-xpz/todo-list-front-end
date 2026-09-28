// `Link` navega entre rotas sem recarregar a página.
import { Link } from 'react-router-dom'

// Reaproveita a aparência dos botões do Design System (aqui o elemento é um
// link, então usamos as CLASSES do botão em vez do componente <Button>).
import buttonStyles from '../styles/components/Button.module.css'
// Estilos exclusivos desta seção (CSS Module).
import styles from '../styles/components/LandingCTA.module.css'

// CTA (Call To Action = "chamada para ação"): a última seção da Landing, cujo
// único objetivo é convencer a pessoa a criar uma conta.
function LandingCTA() {
  return (
    <section className={styles.wrapper}>
      <h2 className={styles.titulo}>Pronto pra organizar sua rotina?</h2>
      {/* Botão grande e primário que leva ao cadastro. */}
      <Link
        to="/cadastro"
        className={`${buttonStyles.button} ${buttonStyles.primary} ${buttonStyles.lg}`}
      >
        Começar agora — é grátis
      </Link>
    </section>
  )
}

export { LandingCTA }
