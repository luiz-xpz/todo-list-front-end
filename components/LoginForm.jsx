// `useState` guarda o que a pessoa digitou e mensagens de erro.
import { useState } from 'react'
// `Link` navega sem recarregar; `useNavigate` navega por código (após o login).
import { Link, useNavigate } from 'react-router-dom'

import { Button } from './Button'
import { Card } from './Card'
import { Input } from './Input'
// Acesso à sessão: de lá vem a função `login`.
import { useAuth } from '../context/AuthContext'

// Estilos exclusivos do formulário de login (CSS Module).
import styles from '../styles/components/LoginForm.module.css'

// Formulário de login. Usa "componentes controlados": cada campo tem um
// estado (`email`, `senha`) que é a ÚNICA fonte da verdade do que aparece
// digitado na tela.
function LoginForm() {
  // Função para trocar de página por código (ex.: ir ao /dashboard).
  const navigate = useNavigate()
  // `login(email, senha)` devolve o usuário se as credenciais conferem, ou
  // `null` se não conferem.
  const { login } = useAuth()

  // Estados do formulário: campos, mensagem de erro e "enviando".
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  // Roda quando o formulário é enviado (botão "Entrar" ou tecla Enter).
  async function aoSubmeter(event) {
    // Impede o comportamento padrão do navegador (recarregar a página).
    event.preventDefault()

    // Limpa o erro da tentativa anterior.
    setErro('')

    // Validações básicas: campos obrigatórios. `return` interrompe a função.
    if (!email) {
      setErro('Informe seu e-mail.')
      return
    }

    if (!senha) {
      setErro('Informe sua senha.')
      return
    }

    // Trava o botão enquanto a verificação está em andamento.
    setEnviando(true)

    try {
      // Pergunta à sessão se e-mail/senha existem no "banco".
      const usuario = await login(email, senha)

      // `null` = credenciais erradas (fluxo normal, não é exceção).
      if (!usuario) {
        setErro('E-mail ou senha incorretos.')
        return
      }

      // Sucesso: vai para a área logada.
      navigate('/dashboard')
    } catch (e) {
      // Falha inesperada (ex.: dados corrompidos): mostra a mensagem.
      setErro(e.message)
    } finally {
      // Sempre destrava o botão, tenha dado certo ou não.
      setEnviando(false)
    }
  }

  return (
    <Card className={styles.card}>
      <h1 className={styles.titulo}>Entrar</h1>

      {/* `noValidate` desliga as mensagens automáticas do navegador: a validação
       * é feita por nós em `aoSubmeter`, com textos em português. */}
      <form
        onSubmit={aoSubmeter}
        className={styles.formulario}
        noValidate
      >
        {/* `value` + `onChange` = campo controlado pelo estado do React. */}
        <Input
          label="E-mail"
          id="email"
          type="email"
          placeholder="voce@exemplo.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <Input
          label="Senha"
          id="senha"
          type="password"
          placeholder="••••••••"
          value={senha}
          onChange={(event) => setSenha(event.target.value)}
        />

        {/* Mensagem de erro só aparece quando `erro` tem texto. `role="alert"`
         * faz leitores de tela avisarem na hora. */}
        {erro && (
          <p role="alert" className={styles.erroGeral}>
            {erro}
          </p>
        )}

        {/* Desabilitado e com texto diferente enquanto envia. */}
        <Button type="submit" variant="primary" disabled={enviando}>
          {enviando ? 'Entrando...' : 'Entrar'}
        </Button>
      </form>

      <p className={styles.rodape}>
        Não tem conta? <Link to="/cadastro">Cadastre-se</Link>
      </p>  

      <p className={styles.rodape}>
        <Link to="/recuperar-senha">Esqueci minha senha</Link>
      </p>
    </Card>
  )
}

export { LoginForm }
