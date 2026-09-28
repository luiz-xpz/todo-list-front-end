// Ícones: alerta (atrasada), calendário (prazo), lápis (editar), lixeira (excluir).
import { AlertTriangle, Calendar, Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'

// Hooks de escrita: cada um chama o `taskService` e devolve estado de "enviando".
import { useAtualizarTask } from '../hooks/useAtualizarTask'
import { useExcluirTask } from '../hooks/useExcluirTask'
// Funções de data: "está atrasada?" e "formata o prazo em pt-BR".
import { estaAtrasada, formatarPrazo } from '../utils/tasks'
import { Button } from './Button'
import { Card } from './Card'
import { Modal } from './Modal'
import { PriorityBadge } from './PriorityBadge'
import { TaskForm } from './TaskForm'
// Estilos exclusivos do cartão de tarefa (CSS Module).
import styles from '../styles/components/TaskCard.module.css'

/**
 * Substitui `TaskItem` — edição deixou de ser um `<input>` inline dentro do
 * próprio card (suficiente quando só existia texto pra editar) e virou
 * `TaskForm` reaberto dentro de um `Modal`, porque agora também dá pra
 * editar prioridade e prazo, não só o título.
 * @param {{ task: object, onAlterada: () => void }} props
 */
function TaskCard({ task, onAlterada }) {
  // Modal de edição aberto?
  const [editando, setEditando] = useState(false)
  // Modal de confirmação de exclusão aberto?
  const [confirmandoExclusao, setConfirmandoExclusao] = useState(false)
  // Mensagem de erro de uma ação que falhou.
  const [erro, setErro] = useState(null)

  // `enviando: alternando` RENOMEIA a variável `enviando` para `alternando`,
  // porque usamos dois hooks que devolvem o mesmo nome. `onAlterada` é
  // chamado ao terminar (a página recarrega a lista).
  const { atualizar, enviando: alternando } = useAtualizarTask(onAlterada)
  const { excluir, enviando: excluindo } = useExcluirTask(onAlterada)

  // Valores derivados da tarefa (recalculados a cada renderização).
  const concluida = task.status === 'concluida'
  const atrasada = estaAtrasada(task)

  // Marca/desmarca a tarefa: se estava concluída volta a pendente, e vice-versa.
  async function aoAlternarStatus() {
    setErro(null)
    try {
      await atualizar(task.id, { status: concluida ? 'pendente' : 'concluida' })
    } catch (e) {
      setErro(e.message)
    }
  }

  // Confirmado no modal: apaga a tarefa e fecha o modal.
  async function aoConfirmarExclusao() {
    setErro(null)
    try {
      await excluir(task.id)
      setConfirmandoExclusao(false)
    } catch (e) {
      setErro(e.message)
    }
  }

  return (
    // Aplica a classe `.concluida` (visual "riscado/apagado") só quando concluída.
    <Card className={`${styles.card} ${concluida ? styles.concluida : ''}`}>
      <div className={styles.linha}>
        {/* Caixa de marcar: concluir/reabrir. `aria-label` descreve a AÇÃO que
         * o clique fará, para leitores de tela. */}
        <input
          type="checkbox"
          checked={concluida}
          onChange={aoAlternarStatus}
          disabled={alternando}
          aria-label={concluida ? 'Reabrir tarefa' : 'Concluir tarefa'}
          className={styles.checkbox}
        />

        <div className={styles.info}>
          <span className={styles.titulo}>{task.titulo}</span>
          <div className={styles.meta}>
            <PriorityBadge prioridade={task.prioridade} />
            {/* Só mostra o prazo se a tarefa tiver um. Atrasada ganha ícone de
             * alerta e a classe vermelha `.prazoAtrasado`. */}
            {task.prazo ? (
              <span className={`${styles.prazo} ${atrasada ? styles.prazoAtrasado : ''}`}>
                {atrasada ? (
                  <AlertTriangle size={14} aria-hidden="true" />
                ) : (
                  <Calendar size={14} aria-hidden="true" />
                )}
                {formatarPrazo(task.prazo)}
              </span>
            ) : null}
          </div>
        </div>

        <div className={styles.acoes}>
          {/* Botões só com ícone precisam de `aria-label` (não têm texto visível). */}
          <Button variant="ghost" size="sm" onClick={() => setEditando(true)} aria-label="Editar tarefa">
            <Pencil size={16} aria-hidden="true" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setConfirmandoExclusao(true)}
            aria-label="Excluir tarefa"
          >
            <Trash2 size={16} aria-hidden="true" />
          </Button>
        </div>
      </div>

      {/* Erro de alguma ação (concluir/excluir), se houver. */}
      {erro ? (
        <p role="alert" className={styles.erro}>
          {erro}
        </p>
      ) : null}

      {/* Modal de edição: reaproveita o mesmo `TaskForm` do "criar", mas
       * recebendo a tarefa para preencher os campos. */}
      <Modal open={editando} onClose={() => setEditando(false)} title="Editar tarefa">
        <TaskForm
          tarefaEmEdicao={task}
          aoSalvar={() => {
            setEditando(false)
            onAlterada()
          }}
          aoCancelar={() => setEditando(false)}
        />
      </Modal>

      {/* Modal de confirmação: excluir é irreversível, então pedimos um "tem certeza?". */}
      <Modal
        open={confirmandoExclusao}
        onClose={() => setConfirmandoExclusao(false)}
        title="Excluir tarefa"
      >
        <p className={styles.confirmacaoTexto}>
          Tem certeza que deseja excluir <strong>{task.titulo}</strong>? Essa ação não pode ser
          desfeita.
        </p>
        <div className={styles.confirmacaoAcoes}>
          <Button variant="ghost" onClick={() => setConfirmandoExclusao(false)}>
            Cancelar
          </Button>
          <Button variant="danger" onClick={aoConfirmarExclusao} disabled={excluindo}>
            {excluindo ? 'Excluindo...' : 'Excluir'}
          </Button>
        </div>
      </Modal>
    </Card>
  )
}

export { TaskCard }
