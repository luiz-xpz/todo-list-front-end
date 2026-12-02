// Ícones dos dois estados vazios: prancheta (sem tarefas) e lupa cortada
// (filtro sem resultado).
import { ClipboardList, SearchX } from 'lucide-react'

import { EmptyState } from './EmptyState'
import { TaskCard } from './TaskCard'
// Estilos exclusivos da lista (CSS Module).
import styles from '../styles/components/TaskList.module.css'

/** Lista de tarefas. Decide sozinha entre mostrar os cartões ou uma mensagem
 * de "vazio" — e escolhe QUAL mensagem conforme haja filtro ativo ou não.
 * @param {{ tasks: object[], temFiltroAtivo: boolean, onAlterada: () => void }} props */
function TaskList({ tasks, temFiltroAtivo, onAlterada }) {
  // Lista vazia: mostra uma mensagem em vez de uma tela em branco.
  if (tasks.length === 0) {
    // Há filtro/busca ativo → o vazio significa "nada combinou com o filtro".
    return temFiltroAtivo ? (
      <EmptyState
        icon={SearchX}
        title="Nenhuma tarefa encontrada"
        description="Tente ajustar a busca ou os filtros."
      />
    ) : (
      // Sem filtro → a pessoa realmente ainda não criou nenhuma tarefa.
      <EmptyState
        icon={ClipboardList}
        title="Nenhuma tarefa ainda"
        description="Adicione a primeira tarefa no formulário acima."
      />
    )
  }

  // Há tarefas: um `TaskCard` para cada uma. `key` (id único) permite ao React
  // reaproveitar corretamente cada cartão quando a lista muda.
  return (
    <div className={styles.lista}>
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onAlterada={onAlterada} />
      ))}
    </div>
  )
}

export { TaskList }
