// O formulário em si (campos, validação, criação da conta) mora no componente.
import { CadastroForm } from '../components/CadastroForm'
// Estilos exclusivos desta página (CSS Module): centraliza o formulário.
import styles from '../styles/pages/CadastroPage.module.css'

// Página de cadastro: uma "página fina" — só posiciona o formulário na tela.
function CadastroPage() {
  return (
    <div className={styles.wrapper}>
      <CadastroForm />
    </div>
  )
}

export { CadastroPage }
