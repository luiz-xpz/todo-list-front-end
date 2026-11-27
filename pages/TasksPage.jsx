// `useState` guarda os filtros escolhidos pela pessoa.
import { useState } from 'react'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
// Mostra "carregando"/"erro" antes de exibir o conteúdo da página.
import { PageStateBoundary } from '../components/PageStateBoundary'
import { TaskFilters } from '../components/TaskFilters'
import { TaskForm } from '../components/TaskForm'
import { TaskList } from '../components/TaskList'
// Hook de leitura: busca, filtra e ordena as tarefas do usuário logado.
import { useTasks } from '../hooks/useTasks'
// Estilos exclusivos desta página (CSS Module).
import styles from '../styles/pages/TasksPage.module.css'

// Estado inicial dos filtros: nada filtrado, ordenado pelas mais recentes.
// Constante FORA do componente porque nunca muda (não é recriada a cada render).
const FILTROS_INICIAIS = { busca: '', status: 'todas', prioridade: 'todas', ordenarPor: 'recente' }
const POR_PAGINA = 20 
/**
 * Reescrita completa (Fase 5) — o conteúdo (formulário + busca + lista) é o
 * mesmo espírito da versão original, só que agora vindo de `taskService`
 * (por usuário) em vez de um `useState` lendo `localStorage` direto, com
 * filtro de status/prioridade/ordenação a mais.
 *
 * `PageStateBoundary` cobre carregando/erro (Fase 6); "vazio" continua fora
 * dele — `TaskList` já decide sozinho entre dois textos diferentes ("sem
 * tarefas" x "filtro sem resultado"), então passar `vazio`/`estadoVazio`
 * aqui só duplicaria essa decisão.
 */
function TasksPage() {
  // Os filtros vivem AQUI (na página) e são repassados para os filhos.
  const [filtros, setFiltros] = useState(FILTROS_INICIAIS)
  // `dado: tasks` RENOMEIA o campo `dado` para `tasks`. Sempre que `filtros`
  // muda, o hook busca de novo sozinho.
  const [limite, setLimite] = useState(POR_PAGINA) 
  const { dado: tasks, total, carregando, erro, recarregar } = useTasks({ ...filtros, limite }) 
  // Recebe só o que mudou (ex.: `{ status: 'pendente' }`) e mescla nos filtros
  // atuais: `...atual` mantém o resto, `...patch` sobrescreve o campo alterado.
  function aoMudarFiltros(patch) {
    setFiltros((atual) => ({ ...atual, ...patch }))
    setLimite(POR_PAGINA) 
  }

  // Há algum filtro ativo? A busca só conta com 3+ letras (mesma regra do
  // `useTasks`). Usado por `TaskList` para escolher a mensagem de "vazio".
  const temFiltroAtivo =
    filtros.busca.trim().length >= 3 || filtros.status !== 'todas' || filtros.prioridade !== 'todas'

  return (
    <div className={styles.wrapper}>
      <div className={styles.cabecalho}>
        <h1 className={styles.titulo}>Organize suas tarefas</h1>
        <p className={styles.subtitulo}>Mantenha sua produtividade em dia</p>
      </div>

      {/* Formulário de CRIAR tarefa. `aoSalvar={recarregar}`: depois de salvar,
       * a lista é buscada de novo para mostrar a tarefa nova. */}
      <Card>
        <TaskForm aoSalvar={recarregar} />
      </Card>

      {/* Busca + filtros. Não guarda estado próprio: mostra `filtros` e avisa
       * mudanças por `aoMudarFiltros`. */}
      <Card>
        <TaskFilters filtros={filtros} onChangeFiltros={aoMudarFiltros} />
      </Card>

      {/* Enquanto carrega/erra, mostra o aviso; no caso feliz, mostra a lista. */}
      <PageStateBoundary
        carregando={carregando}
        erro={erro}
        recarregar={recarregar}
        mensagemCarregando="Carregando tarefas..."
      >
        {/* `tasks ?? []`: antes da primeira resposta `tasks` é `null`; usar um
         * array vazio evita erro ao ler `.length`/`.map`. */}
        <TaskList tasks={tasks ?? []} temFiltroAtivo={temFiltroAtivo} onAlterada={recarregar} />
        {tasks?.length > 0 ? ( 
          <div className={styles.paginacao}> 
            <span> 
              Mostrando {tasks.length} de {total} tarefas 
            </span> 
            {tasks.length < total ? ( 
              <Button variant="ghost" onClick={() => setLimite((atual) => atual + POR_PAGINA)}> 
                Carregar mais 
              </Button> 
            ) : null} 
          </div> 
        ) : null} 
      </PageStateBoundary>
    </div>
  )
}

export { TasksPage }
