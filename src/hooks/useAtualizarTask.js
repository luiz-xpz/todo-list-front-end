import { useState } from 'react'

import { taskService } from '../services/taskService'

/** Mutation genérica de "atualizar tarefa" — serve pra editar
 * (título/prioridade/prazo) e pra concluir/reabrir (`{ status: ... }`), sem
 * um hook por operação (ver comentário em `taskService.atualizar`).
 * @param {(task: object) => void} [aoConcluir]
 */
function useAtualizarTask(aoConcluir) {
  // `true` enquanto a atualização está em andamento (desabilita botões).
  const [enviando, setEnviando] = useState(false)
  // Erro da última tentativa (ou `null`).
  const [erro, setErro] = useState(null)

  // `dadosParciais` traz só os campos que mudaram (ex.: `{ status: 'concluida' }`).
  async function atualizar(id, dadosParciais) {
    setEnviando(true)
    setErro(null)
    try {
      const atualizada = await taskService.atualizar(id, dadosParciais)
      // `?.()` só chama a função se ela foi informada (é opcional).
      aoConcluir?.(atualizada)
      return atualizada
    } catch (e) {
      setErro(e)
      // Relança para quem chamou (o componente) também poder reagir/mostrar.
      throw e
    } finally {
      // Sempre desliga o "enviando", tenha dado certo ou não.
      setEnviando(false)
    }
  }

  return { atualizar, enviando, erro }
}

export { useAtualizarTask }
