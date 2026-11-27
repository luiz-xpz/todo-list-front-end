
import { CalendarCheck, Flame, Percent, Timer } from 'lucide-react'
import { Card } from '../components/Card'
import { PageStateBoundary } from '../components/PageStateBoundary'
import { PriorityBadge } from '../components/PriorityBadge'
import { StatCard } from '../components/StatCard'
import { useAnalytics } from '../hooks/useAnalytics'
import styles from '../styles/pages/AnalyticsPage.module.css'

const DIAS_JANELA = 7

const FORMATADOR_DIA_SEMANA = new Intl.DateTimeFormat('pt-BR', {
  weekday: 'short',
})

const ORDEM_PRIORIDADE = ['urgente', 'alta', 'media', 'baixa']

function AnalyticsPage() {
  const { dado, carregando, erro, recarregar } =
    useAnalytics(DIAS_JANELA)

  const taxaConclusao = dado?.taxaConclusao ?? 0
  const concluidasNaJanela = dado?.concluidasNaJanela ?? 0

  const porDia = (dado?.concluidasPorDia ?? []).map(
    ({ dia, quantidade }) => ({
      chave: dia,
      label: FORMATADOR_DIA_SEMANA.format(
        new Date(`${dia}T00:00:00`)
      ),
      quantidade,
    })
  )

  const maiorPorDia = Math.max(
    1,
    ...porDia.map((dia) => dia.quantidade)
  )

  const porPrioridade = ORDEM_PRIORIDADE.map((prioridade) => ({
    prioridade,
    quantidade: dado?.pendentesPorPrioridade?.[prioridade] ?? 0,
  }))

  const maiorPorPrioridade = Math.max(
    1,
    ...porPrioridade.map((item) => item.quantidade)
  )

  const tempoMedio = dado?.tempoMedioConclusaoDias
  const noPrazo = dado?.percentualNoPrazo

  return (
    <div className={styles.wrapper}>
      <div className={styles.cabecalho}>
        <h1 className={styles.titulo}>Analytics</h1>

        <p className={styles.subtitulo}>
          Sua produtividade em números.
        </p>
      </div>

      <PageStateBoundary
        carregando={carregando}
        erro={erro}
        recarregar={recarregar}
        mensagemCarregando="Calculando suas estatísticas..."
      >
        <div className={styles.stats}>
          <StatCard
            icon={Percent}
            label="Taxa de conclusão"
            value={`${taxaConclusao}%`}
            tone="primary"
          />

          <StatCard
            icon={Flame}
            label="Concluídas em 7 dias"
            value={concluidasNaJanela}
            tone="success"
          />

          <StatCard
            icon={Timer}
            label="Tempo médio para concluir"
            value={
              tempoMedio == null
                ? '—'
                : `${tempoMedio.toLocaleString('pt-BR')} dias`
            }
          />

          <StatCard
            icon={CalendarCheck}
            label="Concluídas no prazo"
            value={noPrazo == null ? '—' : `${noPrazo}%`}
            tone="primary"
          />
        </div>

        {/* Gráfico de tarefas concluídas por dia */}

        <Card className={styles.card}>
          <h2 className={styles.cardTitulo}>
            Concluídas por dia
          </h2>

          <div
            className={styles.grafico}
            role="img"
            aria-label="Gráfico de tarefas concluídas nos últimos 7 dias"
          >
            {porDia.map((dia) => (
              <div
                key={dia.chave}
                className={styles.coluna}
              >
                <span className={styles.colunaValor}>
                  {dia.quantidade > 0 ? dia.quantidade : ''}
                </span>

                <div
                  className={styles.barra}
                  style={{
                    height: `${(dia.quantidade / maiorPorDia) * 100}%`,
                  }}
                />

                <span className={styles.colunaLabel}>
                  {dia.label}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Gráfico de tarefas pendentes por prioridade */}

        <Card className={styles.card}>
          <h2 className={styles.cardTitulo}>
            Pendentes por prioridade
          </h2>

          <div className={styles.linhasPrioridade}>
            {porPrioridade.map(({ prioridade, quantidade }) => (
              <div
                key={prioridade}
                className={styles.linhaPrioridade}
              >
                <PriorityBadge prioridade={prioridade} />

                <div className={styles.trilha}>
                  <div
                    className={styles.trilhaBarra}
                    style={{
                      width: `${(quantidade / maiorPorPrioridade) * 100}%`,
                    }}
                  />
                </div>

                <span className={styles.linhaQuantidade}>
                  {quantidade}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </PageStateBoundary>
    </div>
  )
}

export { AnalyticsPage }
