import { useState } from 'react'

import { useAuth } from '../context/AuthContext'
import { taskService } from '../services/taskService'

/** Mutation de criar tarefa — `usuarioId` vem da sessão (`useAuth`), quem
 * chama nunca precisa passar isso manualmente.
 * @param {(task: object) => void} [aoConcluir]
 */
function useCriarTask(aoConcluir) {
  // Quem está logado: o dono da tarefa que será criada.
  const { usuario } = useAuth()
  // `true` enquanto a criação está em andamento.
  const [enviando, setEnviando] = useState(false)
  // Erro da última tentativa (ou `null`).
  const [erro, setErro] = useState(null)

  async function criar(dados) {
    setEnviando(true)
    setErro(null)
    try {
      // Junta os dados do formulário com o id do dono (vindo da sessão).
      const nova = await taskService.criar({ ...dados, usuarioId: usuario.id })
      // `?.()` só chama a função se ela foi informada (é opcional).
      aoConcluir?.(nova)
      return nova
    } catch (e) {
      setErro(e)
      // Relança para o componente também poder mostrar a mensagem.
      throw e
    } finally {
      // Sempre desliga o "enviando", tenha dado certo ou não.
      setEnviando(false)
    }
  }

  return { criar, enviando, erro }
}

export { useCriarTask }
