import { useState } from 'react'

import { taskService } from '../services/taskService'

/** Mutation de excluir tarefa — mesmo formato de `useAtualizarTask`/
 * `useCriarTask`: devolve a função, o estado "enviando" e o erro.
 * @param {() => void} [aoConcluir] */
function useExcluirTask(aoConcluir) {
  // `true` enquanto a exclusão está em andamento (desabilita o botão).
  const [enviando, setEnviando] = useState(false)
  // Erro da última tentativa (ou `null`).
  const [erro, setErro] = useState(null)

  async function excluir(id) {
    setEnviando(true)
    setErro(null)
    try {
      await taskService.remover(id)
      // Avisa quem chamou (ex.: para recarregar a lista).
      aoConcluir?.()
    } catch (e) {
      setErro(e)
      // Relança para o componente também poder mostrar a mensagem.
      throw e
    } finally {
      // Sempre desliga o "enviando", tenha dado certo ou não.
      setEnviando(false)
    }
  }

  return { excluir, enviando, erro }
}

export { useExcluirTask }
