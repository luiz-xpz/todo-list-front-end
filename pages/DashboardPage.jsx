// Ícones de linha da biblioteca lucide-react.
import { AlertTriangle, Calendar, CheckCircle2, ClipboardList, Clock, PartyPopper } from 'lucide-react'
// `Link` navega sem recarregar; `useNavigate` navega por código (botão do estado vazio).
import { Link, useNavigate } from 'react-router-dom'

import { Card } from '../components/Card'
import { EmptyState } from '../components/EmptyState'
// Mostra "carregando"/"erro" antes de exibir o conteúdo da página.
import { PageStateBoundary } from '../components/PageStateBoundary'
import { PriorityBadge } from '../components/PriorityBadge'
import { StatCard } from '../components/StatCard'
// Sessão: de lá vem o nome do usuário para a saudação.
import { useAuth } from '../context/AuthContext'
// Hook de leitura das tarefas do usuário logado.
import { useTasks } from '../hooks/useTasks'
// Funções de data: "está atrasada?" e "formata o prazo em pt-BR".
import { estaAtrasada, formatarPrazo } from '../utils/tasks'
// Estilos exclusivos desta página (CSS Module).
import styles from '../styles/pages/DashboardPage.module.css'

// Quantas tarefas aparecem na lista "Próximas tarefas".
const MAX_PROXIMAS = 5

/** Só as pendentes, mais próximas do prazo primeiro; sem prazo vai pro fim.
 * Mesmo critério do sort `'prazo'` de `useTasks`, mas aplicado a um recorte
 * diferente (só pendentes, só top N) — não compensa reexportar o comparador
 * interno de lá só pra isto. */
function selecionarProximas(tasks) {
  return tasks
    // 1) mantém só as pendentes (`filter` cria um array NOVO, então o `sort`
    //    abaixo não altera o array original);
    .filter((task) => task.status === 'pendente')
    // 2) ordena: quem não tem prazo vai para o fim, os demais por data crescente;
    .sort((a, b) => {
      if (!a.prazo) return 1
      if (!b.prazo) return -1
      return new Date(a.prazo) - new Date(b.prazo)
    })
    // 3) fica só com as primeiras `MAX_PROXIMAS`.
    .slice(0, MAX_PROXIMAS)
}

/**
 * Nasce na Fase 6 — tela de resumo pra quem acabou de logar (novo destino
 * padrão pós-login/cadastro), separada de `/tasks`. Só LÊ: nenhum
 * criar/editar/excluir aqui, isso já existe e continua vivendo só em
 * `TasksPage` — repetir o formulário aqui seria aumentar escopo sem um
 * motivo real (é literalmente `<Link to="/tasks">`).
 *
 * Reusa `useTasks()` sem filtros (== todas as tarefas do usuário) em vez de
 * um hook novo: seria a mesma chamada a `taskService.listarPorUsuario`
 * escrita duas vezes.
 */
function DashboardPage() {
  // Quem está logado (para a saudação).
  const { usuario } = useAuth()
  const navigate = useNavigate()
  // `dado: tasks` RENOMEIA o campo `dado` para `tasks`. Sem argumento = sem filtros.
  const { dado: tasks, carregando, erro, recarregar } = useTasks()

  // Primeiro nome: divide o nome completo nos espaços e pega o 1º pedaço. `?.`
  // evita erro se `usuario`/`nome` não existirem; `?? ''` dá um texto vazio.
  const primeiroNome = usuario?.nome?.split(' ')[0] ?? ''
  // Antes da primeira resposta `tasks` é `null`; usar `[]` evita erro nos cálculos.
  const todas = tasks ?? []
  // Contagens exibidas nos cartões de resumo.
  const concluidas = todas.filter((task) => task.status === 'concluida').length
  const pendentes = todas.length - concluidas
  // `filter(estaAtrasada)`: passa cada tarefa direto para a função de checagem.
  const atrasadas = todas.filter(estaAtrasada).length
  const proximas = selecionarProximas(todas)

  return (
    <div className={styles.wrapper}>
      <div className={styles.cabecalho}>
        <h1 className={styles.titulo}>Olá, {primeiroNome}!</h1>
        <p className={styles.subtitulo}>Aqui está um resumo das suas tarefas.</p>
      </div>

      {/* Enquanto carrega/erra, mostra o aviso; no caso feliz, mostra o painel. */}
      <PageStateBoundary
        carregando={carregando}
        erro={erro}
        recarregar={recarregar}
        mensagemCarregando="Carregando seu painel..."
      >
        {/* Quatro cartões de resumo. `tone` define a cor do ícone e do número. */}
        <div className={styles.stats}>
          <StatCard icon={ClipboardList} label="Total" value={todas.length} />
          <StatCard icon={Clock} label="Pendentes" value={pendentes} tone="primary" />
          <StatCard icon={CheckCircle2} label="Concluídas" value={concluidas} tone="success" />
          <StatCard icon={AlertTriangle} label="Atrasadas" value={atrasadas} tone="danger" />
        </div>

        <Card className={styles.proximasCard}>
          <div className={styles.proximasCabecalho}>
            <h2 className={styles.proximasTitulo}>Próximas tarefas</h2>
            <Link to="/tasks" className={styles.verTodas}>
              Ver todas →
            </Link>
          </div>

          {/* Três situações possíveis (operador ternário encadeado):
           * 1) há próximas tarefas → lista;
           * 2) não há NENHUMA tarefa → convite para criar a primeira;
           * 3) há tarefas, mas nenhuma pendente → mensagem de "tudo em dia". */}
          {proximas.length > 0 ? (
            <ul className={styles.proximasLista}>
              {proximas.map((task) => (
                <li key={task.id} className={styles.proximaItem}>
                  <PriorityBadge prioridade={task.prioridade} />
                  <span className={styles.proximaTitulo}>{task.titulo}</span>
                  {/* Prazo (com ícone) só aparece se a tarefa tiver um. Atrasada
                   * ganha a classe vermelha e o ícone de alerta. */}
                  {task.prazo ? (
                    <span
                      className={`${styles.proximaPrazo} ${estaAtrasada(task) ? styles.proximaPrazoAtrasado : ''}`}
                    >
                      {estaAtrasada(task) ? (
                        <AlertTriangle size={14} aria-hidden="true" />
                      ) : (
                        <Calendar size={14} aria-hidden="true" />
                      )}
                      {formatarPrazo(task.prazo)}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : todas.length === 0 ? (
            <EmptyState
              icon={ClipboardList}
              title="Você ainda não tem tarefas"
              description="Crie a primeira para começar a organizar seu dia."
              actionLabel="Criar tarefa"
              // O botão leva à página de tarefas, onde fica o formulário.
              onAction={() => navigate('/tasks')}
              // Dentro de um card que já tem um <h2>, o título precisa ser <h3>.
              titleAs="h3"
            />
          ) : (
            <EmptyState
              icon={PartyPopper}
              title="Tudo em dia!"
              description="Nenhuma tarefa pendente no momento."
              titleAs="h3"
            />
          )}
        </Card>
      </PageStateBoundary>
    </div>
  )
}

export { DashboardPage }
