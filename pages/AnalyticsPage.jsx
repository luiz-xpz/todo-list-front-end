// Ícones: porcentagem (taxa de conclusão) e chama (sequência recente).
import { Flame, Percent } from 'lucide-react'

import { Card } from '../components/Card'
// Mostra "carregando"/"erro" antes de exibir o conteúdo da página.
import { PageStateBoundary } from '../components/PageStateBoundary'
import { PriorityBadge } from '../components/PriorityBadge'
import { StatCard } from '../components/StatCard'
// Hook de leitura das tarefas do usuário logado.
import { useTasks } from '../hooks/useTasks'
// Estilos exclusivos desta página (CSS Module).
import styles from '../styles/pages/AnalyticsPage.module.css'

// Quantos dias aparecem no gráfico "Concluídas por dia".
const DIAS_JANELA = 7
// Formatador do nome do dia da semana abreviado em português ("seg.", "ter."...).
const FORMATADOR_DIA_SEMANA = new Intl.DateTimeFormat('pt-BR', { weekday: 'short' })
// Mais urgente primeiro — mesma ordem de prioridade já usada no sort de `useTasks`
// (`PESO_PRIORIDADE`, arquivo interno de lá); pequeno demais pra valer exportar.
const ORDEM_PRIORIDADE = ['urgente', 'alta', 'media', 'baixa']

/** Chave `AAAA-MM-DD` em horário LOCAL (nunca `toISOString()`, que converte
 * pra UTC e pode jogar a data pro dia errado perto da virada) — mesma
 * preocupação de fuso horário já registrada em `utils/tasks.js`. */
function chaveDiaLocal(data) {
  // `getMonth()` começa em 0 (janeiro = 0), por isso o `+ 1`. `padStart(2, '0')`
  // completa com zero à esquerda: "3" vira "03".
  return `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(2, '0')}-${String(data.getDate()).padStart(2, '0')}`
}

/** Os últimos `n` dias (incluindo hoje), do mais antigo pro mais recente —
 * são as colunas do gráfico, existam ou não tarefas concluídas nelas. */
function ultimosDias(n) {
  const hoje = new Date()
  // Zera a hora: trabalhamos só com DIAS inteiros.
  hoje.setHours(0, 0, 0, 0)
  // `Array.from({ length: n }, fn)` cria um array de `n` posições, chamando `fn`
  // com o índice `i` (o primeiro parâmetro `_` não é usado).
  return Array.from({ length: n }, (_, i) => {
    // Copia `hoje` e recua `(n - 1 - i)` dias: i=0 é o mais antigo, i=n-1 é hoje.
    const dia = new Date(hoje)
    dia.setDate(dia.getDate() - (n - 1 - i))
    return dia
  })
}

/** Quantas tarefas foram concluídas em cada um dos últimos `n` dias —
 * `concluidoEm` é o campo que a Fase 5 já deixou reservado pra isto. */
function concluidasPorDia(tasks, dias) {
  // `Map` (chave → valor) começando com 0 para cada dia da janela.
  const contagem = new Map(dias.map((dia) => [chaveDiaLocal(dia), 0]))

  tasks.forEach((task) => {
    // Tarefa nunca concluída (ou reaberta) não entra na contagem.
    if (!task.concluidoEm) return
    const chave = chaveDiaLocal(new Date(task.concluidoEm))
    // Só conta se o dia da conclusão estiver dentro da janela de dias.
    if (contagem.has(chave)) {
      contagem.set(chave, contagem.get(chave) + 1)
    }
  })

  // Monta a lista final: uma entrada por dia, com rótulo e quantidade.
  return dias.map((dia) => ({
    chave: chaveDiaLocal(dia),
    label: FORMATADOR_DIA_SEMANA.format(dia),
    quantidade: contagem.get(chaveDiaLocal(dia)),
  }))
}

/** Só as pendentes — "vou ter que fazer o quê" é a pergunta que essa
 * distribuição responde; tarefa concluída não compete mais por atenção. */
function pendentesPorPrioridade(tasks) {
  const pendentes = tasks.filter((task) => task.status === 'pendente')
  // Para cada prioridade (na ordem definida), conta quantas pendentes há.
  return ORDEM_PRIORIDADE.map((prioridade) => ({
    prioridade,
    quantidade: pendentes.filter((task) => task.prioridade === prioridade).length,
  }))
}

/**
 * Nasce na Fase 7 — a "evolução" que a Landing (`LandingFeatures`) já
 * descrevia desde a Fase 3. Dois gráficos desenhados na mão em CSS (barra
 * vertical proporcional à maior contagem do conjunto; barra horizontal pro
 * mesmo princípio aplicado a 4 categorias), mesma técnica do
 * `ReadingStatsCharts` do Lythra — sem biblioteca de gráfico, porque isto é
 * um painel de produtividade simples, não uma plataforma de BI.
 *
 * Reusa `useTasks()` sem filtros, como `DashboardPage` — 3º consumidor da
 * mesma leitura "todas as tarefas do usuário", reforçando que não vale a
 * pena um hook dedicado só pra isto.
 */
function AnalyticsPage() {
  // `dado: tasks` RENOMEIA o campo `dado` para `tasks`. Sem argumento = sem filtros.
  const { dado: tasks, carregando, erro, recarregar } = useTasks()

  // Antes da primeira resposta `tasks` é `null`; `[]` evita erro nos cálculos.
  const todas = tasks ?? []
  const total = todas.length
  const concluidas = todas.filter((task) => task.status === 'concluida').length
  // Porcentagem arredondada; com 0 tarefas devolve 0 (evita divisão por zero).
  const taxaConclusao = total > 0 ? Math.round((concluidas / total) * 100) : 0

  // Dados do gráfico de barras verticais (últimos 7 dias).
  const dias = ultimosDias(DIAS_JANELA)
  const porDia = concluidasPorDia(todas, dias)
  // `reduce` soma as quantidades de todos os dias.
  const concluidasNaJanela = porDia.reduce((soma, dia) => soma + dia.quantidade, 0)
  // Maior valor do conjunto: a barra mais alta ocupa 100% da altura e as
  // demais são proporcionais. `Math.max(1, ...)` evita dividir por zero
  // quando todos os dias estão zerados.
  const maiorPorDia = Math.max(1, ...porDia.map((dia) => dia.quantidade))

  // Dados do gráfico de barras horizontais (pendentes por prioridade).
  const porPrioridade = pendentesPorPrioridade(todas)
  const maiorPorPrioridade = Math.max(1, ...porPrioridade.map((item) => item.quantidade))

  return (
    <div className={styles.wrapper}>
      <div className={styles.cabecalho}>
        <h1 className={styles.titulo}>Analytics</h1>
        <p className={styles.subtitulo}>Sua produtividade em números.</p>
      </div>

      {/* Enquanto carrega/erra, mostra o aviso; no caso feliz, mostra os gráficos. */}
      <PageStateBoundary
        carregando={carregando}
        erro={erro}
        recarregar={recarregar}
        mensagemCarregando="Calculando suas estatísticas..."
      >
        <div className={styles.stats}>
          <StatCard icon={Percent} label="Taxa de conclusão" value={`${taxaConclusao}%`} tone="primary" />
          <StatCard icon={Flame} label="Concluídas em 7 dias" value={concluidasNaJanela} tone="success" />
        </div>

        {/* Gráfico 1: barras verticais, uma por dia. */}
        <Card className={styles.card}>
          <h2 className={styles.cardTitulo}>Concluídas por dia</h2>
          {/* Para leitores de tela, o gráfico inteiro é UMA imagem (`role="img"`)
           * descrita pelo `aria-label`, em vez de vários elementos soltos. */}
          <div className={styles.grafico} role="img" aria-label="Gráfico de tarefas concluídas nos últimos 7 dias">
            {porDia.map((dia) => (
              <div key={dia.chave} className={styles.coluna}>
                {/* Número acima da barra (vazio quando é zero, para não poluir). */}
                <span className={styles.colunaValor}>{dia.quantidade > 0 ? dia.quantidade : ''}</span>
                {/* Altura da barra = proporção da quantidade em relação à maior. */}
                <div className={styles.barra} style={{ height: `${(dia.quantidade / maiorPorDia) * 100}%` }} />
                <span className={styles.colunaLabel}>{dia.label}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Gráfico 2: barras horizontais, uma por prioridade. */}
        <Card className={styles.card}>
          <h2 className={styles.cardTitulo}>Pendentes por prioridade</h2>
          <div className={styles.linhasPrioridade}>
            {porPrioridade.map(({ prioridade, quantidade }) => (
              <div key={prioridade} className={styles.linhaPrioridade}>
                <PriorityBadge prioridade={prioridade} />
                {/* A "trilha" é o fundo cinza; a barra colorida dentro dela tem
                 * largura proporcional à quantidade. */}
                <div className={styles.trilha}>
                  <div
                    className={styles.trilhaBarra}
                    style={{ width: `${(quantidade / maiorPorPrioridade) * 100}%` }}
                  />
                </div>
                <span className={styles.linhaQuantidade}>{quantidade}</span>
              </div>
            ))}
          </div>
        </Card>
      </PageStateBoundary>
    </div>
  )
}

export { AnalyticsPage }
