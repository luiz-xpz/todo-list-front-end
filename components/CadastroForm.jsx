// `useState` guarda o que a pessoa digitou, o aceite dos termos e mensagens.
import { useState } from 'react'
// `Link` navega sem recarregar; `useNavigate` navega por código (após cadastrar).
import { Link, useNavigate } from 'react-router-dom'

import { Button } from './Button'
import { Card } from './Card'
import { Input } from './Input'
// Janela com o texto dos termos de uso.
import { TermosDeUsoModal } from './TermosDeUsoModal'
// Acesso à sessão: de lá vem a função `cadastrar`.
import { useAuth } from '../context/AuthContext'

// Estilos exclusivos do formulário de cadastro (CSS Module).
import styles from '../styles/components/CadastroForm.module.css'

// Formulário de cadastro. Assim como o de login, usa "componentes
// controlados": o estado do React é a fonte da verdade de cada campo.
function CadastroForm() {
  // Função para trocar de página por código (ex.: ir ao /dashboard).
  const navigate = useNavigate()
  // `cadastrar(dados)` cria a conta e já deixa a pessoa logada.
  const { cadastrar } = useAuth()

  // Um estado para cada campo do formulário.
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [confirmarSenha, setConfirmarSenha] = useState('')
  const [aceiteTermos, setAceiteTermos] = useState(false)

  // Estados de apoio: mensagem de erro, janela de termos aberta? e "enviando".
  const [erro, setErro] = useState('')
  const [termosAbertos, setTermosAbertos] = useState(false)
  const [enviando, setEnviando] = useState(false)

  // Roda quando o formulário é enviado (botão "Criar conta" ou tecla Enter).
  async function aoSubmeter(event) {
    // Impede o comportamento padrão do navegador (recarregar a página).
    event.preventDefault()

    // Limpa o erro da tentativa anterior.
    setErro('')

    // Validações em sequência: a primeira que falhar mostra o erro e para
    // (`return`), assim a pessoa corrige um problema de cada vez.
    if (!nome) {
      setErro('Informe seu nome.')
      return
    }

    if (!email) {
      setErro('Informe seu e-mail.')
      return
    }

    if (!senha) {
      setErro('Informe sua senha.')
      return
    }

    if (senha.length < 6) {
      setErro('A senha precisa ter pelo menos 6 caracteres.')
      return
    }

    if (!confirmarSenha) {
      setErro('Confirme sua senha.')
      return
    }

    // As duas senhas digitadas precisam ser idênticas.
    if (senha !== confirmarSenha) {
      setErro('As senhas não conferem.')
      return
    }

    // O aceite dos termos é obrigatório para criar a conta.
    if (!aceiteTermos) {
      setErro('É preciso aceitar os termos de uso.')
      return
    }

    // Trava o botão enquanto a conta está sendo criada.
    setEnviando(true)

    try {
      // Cria a conta e já deixa a pessoa logada (ver `AuthContext.cadastrar`).
      await cadastrar({ nome, email, senha })
      // Sucesso: vai para a área logada.
      navigate('/dashboard')
    } catch (e) {
      // Ex.: "Já existe uma conta com este e-mail."
      setErro(e.message)
    } finally {
      // Sempre destrava o botão, tenha dado certo ou não.
      setEnviando(false)
    }
  }

  return (
    <Card className={styles.card}>
      <h1 className={styles.titulo}>Criar conta</h1>

      {/* `noValidate` desliga as mensagens automáticas do navegador: a validação
       * é feita por nós em `aoSubmeter`, com textos em português. */}
      <form
        onSubmit={aoSubmeter}
        className={styles.formulario}
        noValidate
      >
        {/* `value` + `onChange` = campo controlado pelo estado do React.
         * `autoComplete` ajuda o navegador a sugerir/preencher o dado certo. */}
        <Input
          label="Nome"
          id="nome"
          placeholder="Seu nome"
          autoComplete="name"
          value={nome}
          onChange={(event) => setNome(event.target.value)}
        />

        <Input
          label="E-mail"
          id="email"
          type="email"
          placeholder="voce@exemplo.com"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <Input
          label="Senha"
          id="senha"
          type="password"
          placeholder="••••••••"
          // `new-password` avisa ao navegador que é uma senha NOVA (não uma já salva).
          autoComplete="new-password"
          value={senha}
          onChange={(event) => setSenha(event.target.value)}
        />

        <Input
          label="Confirmar senha"
          id="confirmarSenha"
          type="password"
          placeholder="••••••••"
          autoComplete="new-password"
          value={confirmarSenha}
          onChange={(event) => setConfirmarSenha(event.target.value)}
        />

        <div className={styles.termosCampo}>
          {/* Envolver checkbox + texto em <label> faz clicar no texto marcar a caixa. */}
          <label className={styles.termos}>
            {/* Checkbox usa `checked` (booleano), não `value`, para ser controlado. */}
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={aceiteTermos}
              onChange={(event) => setAceiteTermos(event.target.checked)}
            />

            <span>
              {/* `{' '}` força um espaço em branco visível entre o texto e o botão. */}
              Ao continuar, você aceita os{' '}

              {/* `type="button"` evita que este botão envie o formulário. Ele só
               * abre a janela com o texto dos termos. */}
              <button
                type="button"
                className={styles.linkTermos}
                onClick={() => setTermosAbertos(true)}
              >
                termos de uso
              </button>

              {' '}do ToDo List.
            </span>
          </label>
        </div>

        {/* Mensagem de erro só aparece quando `erro` tem texto. `role="alert"`
         * faz leitores de tela avisarem na hora. */}
        {erro && (
          <p role="alert" className={styles.erroGeral}>
            {erro}
          </p>
        )}

        {/* Desabilitado e com texto diferente enquanto envia. */}
        <Button type="submit" variant="primary" disabled={enviando}>
          {enviando ? 'Criando conta...' : 'Criar conta'}
        </Button>
      </form>

      <p className={styles.rodape}>
        Já tem conta? <Link to="/login">Entrar</Link>
      </p>

      {/* A janela de termos fica "montada" aqui, mas só aparece quando `open`
       * é verdadeiro. `onClose` é chamado ao apertar Esc, clicar fora ou em X. */}
      <TermosDeUsoModal
        open={termosAbertos}
        onClose={() => setTermosAbertos(false)}
      />
    </Card>
  )
}

export { CadastroForm }
