// `useState` guarda se o "envio" já aconteceu (para trocar a tela).
import { useState } from 'react'
// React Hook Form: gerencia os campos do formulário sem um `useState` por campo.
import { useForm } from 'react-hook-form'
// Ponte entre React Hook Form e Zod (a biblioteca que valida os dados).
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
// Zod: descreve o "formato" válido dos dados (o esquema de validação).
import { z } from 'zod'

import { Button } from './Button'
import { Card } from './Card'
import { Input } from './Input'
// Estilos exclusivos deste formulário (CSS Module).
import styles from '../styles/components/RecuperarSenhaForm.module.css'

// Esquema de validação: o formulário só é aceito se `email` for um texto
// não vazio E tiver formato de e-mail. As mensagens são as exibidas na tela.
const esquema = z.object({
  email: z.string().min(1, 'Informe seu e-mail.').email('E-mail inválido.'),
})

/**
 * 100% simulado — não existe `usuarioService.recuperarSenha` nem envio de
 * e-mail real (não faz sentido criar um método de service pra algo que não
 * tem o que fazer de verdade ainda). Só valida o formato do e-mail via Zod e
 * mostra a confirmação — mesmo comportamento não importa se o e-mail existe
 * ou não, de propósito (não revelar se um e-mail está cadastrado é prática
 * comum de segurança, mesmo aqui sendo só simulação).
 */
function RecuperarSenhaForm() {
  // `false` = mostra o formulário; `true` = mostra a mensagem de confirmação.
  const [enviado, setEnviado] = useState(false)

  const {
    // `register` liga um campo ao formulário (devolve name/onChange/ref).
    register,
    // `handleSubmit` valida antes de chamar a nossa função de envio.
    handleSubmit,
    // `errors`: erros de validação por campo; `isSubmitting`: enviando agora?
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(esquema) })

  // Só é chamada se a validação passar. Como é simulado, apenas troca a tela.
  async function aoSubmeter() {
    setEnviado(true)
  }

  // Depois de enviar, mostra só a confirmação (retorno antecipado do componente).
  if (enviado) {
    return (
      <Card className={styles.card}>
        <h1 className={styles.titulo}>Verifique seu e-mail</h1>
        <p className={styles.mensagem}>
          Se esse e-mail estiver cadastrado, enviamos instruções pra redefinir sua senha.
        </p>
        <Link to="/login" className={styles.link}>
          Voltar para o login
        </Link>
      </Card>
    )
  }

  return (
    <Card className={styles.card}>
      <h1 className={styles.titulo}>Recuperar senha</h1>
      <p className={styles.mensagem}>Informe seu e-mail e enviaremos instruções de recuperação.</p>
      {/* `handleSubmit(aoSubmeter)`: valida com o esquema e só então chama
       * `aoSubmeter`. `noValidate` deixa a validação a cargo do Zod. */}
      <form onSubmit={handleSubmit(aoSubmeter)} className={styles.formulario} noValidate>
        <Input
          label="E-mail"
          id="email"
          type="email"
          placeholder="voce@exemplo.com"
          autoComplete="email"
          // Mensagem de erro do Zod para este campo (ou `undefined` se válido).
          error={errors.email?.message}
          // `{...register('email')}` espalha name/onChange/onBlur/ref no Input.
          {...register('email')}
        />
        <Button type="submit" variant="primary" disabled={isSubmitting}>
          {isSubmitting ? 'Enviando...' : 'Enviar instruções'}
        </Button>
      </form>
      <p className={styles.rodape}>
        <Link to="/login">Voltar para o login</Link>
      </p>
    </Card>
  )
}

export { RecuperarSenhaForm }
