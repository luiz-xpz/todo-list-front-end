
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Clock,
  PartyPopper,
} from 'lucide-react'

import { Link, useNavigate } from 'react-router-dom'
import { Card } from '../components/Card'
import { EmptyState } from '../components/EmptyState'
import { PageStateBoundary } from '../components/PageStateBoundary'
import { PriorityBadge } from '../components/PriorityBadge'
import { StatCard } from '../components/StatCard'
import { useAuth } from '../context/AuthContext'
import { useResumo } from '../hooks/useResumo'
import { useTasks } from '../hooks/useTasks'
import { estaAtrasada, formatarPrazo } from '../utils/tasks'
import styles from '../styles/pages/DashboardPage.module.css'

const MAX_PROXIMAS = 5

function DashboardPage() {
  const { usuario } = useAuth()
  const navigate = useNavigate()
  const resumo = useResumo()

  const proximasTarefas = useTasks({
    status: 'pendente',
    ordenarPor: 'prazo',
    limite: MAX_PROXIMAS,
  })

  const carregando =
    resumo.carregando || proximasTarefas.carregando

  const erro = resumo.erro || proximasTarefas.erro

  function recarregar() {
    resumo.recarregar()
    proximasTarefas.recarregar()
  }

  const primeiroNome = usuario?.nome?.trim().split(/\s+/)[0] ?? ''

  const numeros = resumo.dado ?? {
    total: 0,
    pendentes: 0,
    concluidas: 0,
    atrasadas: 0,
  }

  const proximas = proximasTarefas.dado ?? []

  return (
    <div className={styles.wrapper}>

      {/* Cabeçalho */}
      <div className={styles.cabecalho}>
        <h1 className={styles.titulo}>
          {primeiroNome ? `Olá, ${primeiroNome}!` : 'Olá!'}
        </h1>

        <p className={styles.subtitulo}>
          Aqui está um resumo das suas tarefas.
        </p>
      </div>

      <PageStateBoundary
        carregando={carregando}
        erro={erro}
        recarregar={recarregar}
        mensagemCarregando="Carregando seu painel..."
      >

        {/* Cartões de estatísticas */}
        <div className={styles.stats}>
          <StatCard
            icon={ClipboardList}
            label="Total"
            value={numeros.total}
          />

          <StatCard
            icon={Clock}
            label="Pendentes"
            value={numeros.pendentes}
            tone="primary"
          />

          <StatCard
            icon={CheckCircle2}
            label="Concluídas"
            value={numeros.concluidas}
            tone="success"
          />

          <StatCard
            icon={AlertTriangle}
            label="Atrasadas"
            value={numeros.atrasadas}
            tone="danger"
          />
        </div>

        {/* Próximas tarefas */}
        <Card className={styles.proximasCard}>
          <div className={styles.proximasCabecalho}>
            <h2 className={styles.proximasTitulo}>
              Próximas tarefas
            </h2>

            <Link
              to="/tasks"
              className={styles.verTodas}
            >
              Ver todas
            </Link>
          </div>

          {proximas.length > 0 ? (
            <ul className={styles.proximasLista}>
              {proximas.map((task) => (
                <li
                  key={task.id}
                  className={styles.proximaItem}
                >
                  <PriorityBadge prioridade={task.prioridade} />

                  <span
                    className={styles.proximaTitulo}
                    title={task.titulo}
                  >
                    {task.titulo}
                  </span>

                  {task.prazo ? (
                    <span
                      className={`${styles.proximaPrazo} ${
                        estaAtrasada(task)
                          ? styles.proximaPrazoAtrasado
                          : ''
                      }`}
                    >
                      {estaAtrasada(task) ? (
                        <AlertTriangle
                          size={14}
                          aria-hidden="true"
                        />
                      ) : (
                        <Calendar
                          size={14}
                          aria-hidden="true"
                        />
                      )}

                      {formatarPrazo(task.prazo)}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : numeros.total === 0 ? (
            <EmptyState
              icon={ClipboardList}
              title="Você ainda não tem tarefas"
              description="Crie a primeira para começar a organizar seu dia."
              actionLabel="Criar tarefa"
              onAction={() => navigate('/tasks')}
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
