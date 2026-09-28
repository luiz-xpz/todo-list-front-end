// O formulário em si (campo de e-mail, validação, confirmação) mora no componente.
import { RecuperarSenhaForm } from '../components/RecuperarSenhaForm'
// Estilos exclusivos desta página (CSS Module): centraliza o formulário.
import styles from '../styles/pages/RecuperarSenhaPage.module.css'

// Página de recuperação de senha: uma "página fina" — só posiciona o formulário.
function RecuperarSenhaPage() {
  return (
    <div className={styles.wrapper}>
      <RecuperarSenhaForm />
    </div>
  )
}

export { RecuperarSenhaPage }
