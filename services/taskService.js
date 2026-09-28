// Ferramentas do "banco falso" (localStorage) e do atraso de rede simulado.
import { delay, generateId, readCollection, writeCollection } from './mockStorage'

// Nome da coleção (a "tabela") onde as tarefas ficam guardadas.
const COLECAO = 'tasks'

/**
 * @typedef {Object} Task
 * @property {string} id
 * @property {string} usuarioId - dono da tarefa; cada usuário só vê as próprias
 * @property {string} titulo
 * @property {'pendente' | 'concluida'} status
 * @property {'baixa' | 'media' | 'alta' | 'urgente'} prioridade
 * @property {string | null} prazo - data ISO (só a data, sem hora) ou null (sem prazo)
 * @property {string} criadoEm - data ISO 8601
 * @property {string} atualizadoEm - data ISO 8601
 * @property {string | null} concluidoEm - data ISO 8601 de quando concluiu, ou null —
 *   é o campo que a Fase 7 (Analytics) vai usar pra "concluídas por período";
 *   nunca editado direto, só `atualizar()` decide quando setar/limpar
 */

/** Fixture com tarefas variadas pro usuário de demonstração (prioridades e
 * prazos diferentes, incluindo uma já atrasada) — pra Busca/Filtros terem
 * algo real pra filtrar assim que alguém entra com a conta demo.
 * @type {Task[]} */
const tasksFixture = [
  {
    id: 'task-1',
    usuarioId: 'usuario-1',
    titulo: 'Revisar proposta do cliente',
    status: 'pendente',
    prioridade: 'urgente',
    prazo: '2026-01-05',
    criadoEm: '2026-01-01T10:00:00.000Z',
    atualizadoEm: '2026-01-01T10:00:00.000Z',
    concluidoEm: null,
  },
  {
    id: 'task-2',
    usuarioId: 'usuario-1',
    titulo: 'Organizar planilha de gastos',
    status: 'pendente',
    prioridade: 'media',
    prazo: '2026-01-20',
    criadoEm: '2026-01-02T09:00:00.000Z',
    atualizadoEm: '2026-01-02T09:00:00.000Z',
    concluidoEm: null,
  },
  {
    id: 'task-3',
    usuarioId: 'usuario-1',
    titulo: 'Comprar presente de aniversário',
    status: 'pendente',
    prioridade: 'baixa',
    // Sem prazo definido.
    prazo: null,
    criadoEm: '2026-01-03T14:00:00.000Z',
    atualizadoEm: '2026-01-03T14:00:00.000Z',
    concluidoEm: null,
  },
  {
    id: 'task-4',
    usuarioId: 'usuario-1',
    titulo: 'Enviar relatório mensal',
    // Já concluída: tem `concluidoEm` preenchido (alimenta o Analytics).
    status: 'concluida',
    prioridade: 'alta',
    prazo: '2026-01-04',
    criadoEm: '2025-12-28T08:00:00.000Z',
    atualizadoEm: '2026-01-03T11:00:00.000Z',
    concluidoEm: '2026-01-03T11:00:00.000Z',
  },
]

// Lê TODAS as tarefas de TODOS os usuários (semeando a fixture no primeiro
// acesso). Função interna: quem está fora deste arquivo usa `listarPorUsuario`.
function getAll() {
  return readCollection(COLECAO, tasksFixture)
}

// Devolve só as tarefas do usuário informado — cada pessoa vê apenas as suas.
async function listarPorUsuario(usuarioId) {
  await delay(300)
  return getAll().filter((task) => task.usuarioId === usuarioId)
}

// Cria uma tarefa nova. `dados` traz título, prioridade, prazo e `usuarioId`;
// o resto (id, status, datas) é definido aqui dentro, nunca pelo formulário.
async function criar(dados) {
  await delay(400)
  // Um único "agora" para as duas datas ficarem idênticas na criação.
  const agora = new Date().toISOString()
  const novaTask = {
    ...dados,
    id: generateId('task'),
    // Toda tarefa nasce pendente.
    status: 'pendente',
    criadoEm: agora,
    atualizadoEm: agora,
    concluidoEm: null,
  }

  // A nova vai no INÍCIO da lista (as mais recentes aparecem primeiro).
  writeCollection(COLECAO, [novaTask, ...getAll()])
  return novaTask
}

/** Patch parcial — serve tanto pra editar (título/prioridade/prazo) quanto
 * pra concluir/reabrir (`{ status: 'concluida' | 'pendente' }`), sem um
 * método por operação: é sempre "atualiza estes campos", só o que muda é
 * QUAIS campos vêm no patch. `concluidoEm` é a única coisa calculada aqui
 * dentro em vez de aceita como veio — nunca fica dessincronizado de `status`. */
async function atualizar(id, dadosParciais) {
  await delay(300)
  const tasks = getAll()
  // Posição da tarefa no array (`-1` quando não existe).
  const index = tasks.findIndex((task) => task.id === id)

  if (index === -1) {
    throw new Error('Tarefa não encontrada.')
  }

  const atual = tasks[index]
  // "Vai concluir" = o patch pede `concluida` e ela ainda não estava.
  const vaiConcluir = dadosParciais.status === 'concluida' && atual.status !== 'concluida'
  // "Vai reabrir" = o patch pede `pendente` e ela estava concluída.
  const vaiReabrir = dadosParciais.status === 'pendente' && atual.status === 'concluida'

  const atualizada = {
    // Começa com tudo que já existia...
    ...atual,
    // ...sobrescreve só os campos que vieram no patch...
    ...dadosParciais,
    atualizadoEm: new Date().toISOString(),
    // ...e recalcula `concluidoEm`: agora se concluiu, `null` se reabriu, ou
    // mantém o valor anterior se o status não mudou.
    concluidoEm: vaiConcluir
      ? new Date().toISOString()
      : vaiReabrir
        ? null
        : atual.concluidoEm,
  }

  // Copia o array (não mexe no original), troca a posição e grava.
  const proximas = [...tasks]
  proximas[index] = atualizada
  writeCollection(COLECAO, proximas)
  return atualizada
}

// Apaga uma tarefa pelo id. `filter` mantém todas EXCETO a do id informado.
async function remover(id) {
  await delay(300)
  const tasks = getAll()
  writeCollection(
    COLECAO,
    tasks.filter((task) => task.id !== id),
  )
}

// Objeto que reúne as operações — é isto que hooks e páginas importam.
const taskService = {
  listarPorUsuario,
  criar,
  atualizar,
  remover,
}

export { taskService }
