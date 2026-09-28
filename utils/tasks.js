// Formatador de datas em português do Brasil: dia com 2 dígitos + mês
// abreviado (ex.: "05 de jan."). Criado uma vez só (fora das funções) porque
// `Intl.DateTimeFormat` é relativamente "caro" de construir.
const FORMATADOR_DATA = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short' })

/**
 * Extraído de `TaskCard` na Fase 6 — `DashboardPage` passou a ser o 2º lugar
 * que precisa da mesma lógica de data ("essa tarefa venceu?", "que dia é
 * esse prazo em pt-BR?"). Duplicar as 2 funções seria arriscado: o detalhe
 * do fuso horário abaixo é sutil, e uma cópia divergindo silenciosamente da
 * outra reintroduziria o bug que o comentário original já evitou.
 */

/** `prazo` é `YYYY-MM-DD` (sem hora) — criar a data direto com `new
 * Date('YYYY-MM-DD')` interpreta como UTC meia-noite, que pode exibir o dia
 * ANTERIOR em fusos negativos (ex.: Brasil). Somar o horário local evita
 * esse desvio de 1 dia. */
function formatarPrazo(prazo) {
  // `T00:00:00` (sem "Z") faz o JavaScript entender como meia-noite no fuso
  // LOCAL do usuário, em vez de UTC.
  return FORMATADOR_DATA.format(new Date(`${prazo}T00:00:00`))
}

// Uma tarefa está atrasada quando NÃO está concluída, TEM prazo e esse prazo
// é anterior a hoje.
function estaAtrasada(task) {
  // Concluída ou sem prazo nunca é "atrasada".
  if (task.status === 'concluida' || !task.prazo) return false
  const hoje = new Date()
  // Zera hora/minuto/segundo: compara só o DIA (uma tarefa que vence hoje
  // ainda não conta como atrasada).
  hoje.setHours(0, 0, 0, 0)
  return new Date(`${task.prazo}T00:00:00`) < hoje
}

export { formatarPrazo, estaAtrasada }
