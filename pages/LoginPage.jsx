// O formulário em si (campos, validação, chamada de login) mora no componente.
import { LoginForm } from '../components/LoginForm'
// Estilos exclusivos desta página (CSS Module): centraliza o formulário.
import styles from '../styles/pages/LoginPage.module.css'

// Página de login: uma "página fina" — só posiciona o formulário na tela.
function LoginPage() {
  return (
    <div className={styles.wrapper}>
      <LoginForm />
    </div>
  )
}

export { LoginPage }
