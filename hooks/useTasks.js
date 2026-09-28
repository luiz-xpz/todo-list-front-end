import { useCallback } from 'react'

import { useAuth } from '../context/AuthContext'
import { taskService } from '../services/taskService'
import { useAsync } from './useAsync'

// "Peso" de cada prioridade para ordenar: quanto MENOR o número, mais no topo
// da lista (urgente = 0 aparece primeiro).
const PESO_PRIORIDADE = { urgente: 0, alta: 1, media: 2, baixa: 3 }

// Devolve uma CÓPIA ordenada da lista, de acordo com o critério escolhido.
function ordenar(tasks, ordenarPor) {
  // `sort` altera o array original; trabalhar numa cópia evita efeitos
  // colaterais no array que veio de fora.
  const copia = [...tasks]

  if (ordenarPor === 'prazo') {
    // Sem prazo vai pro fim da lista — não faz sentido competir por posição
    // com tarefas que têm data real.
    return copia.sort((a, b) => {
      // O retorno de `sort`: positivo = `a` depois de `b`; negativo = `a` antes.
      if (!a.prazo) return 1
      if (!b.prazo) return -1
      // Subtrair datas dá a diferença em milissegundos: prazo mais próximo primeiro.
      return new Date(a.prazo) - new Date(b.prazo)
    })
  }

  if (ordenarPor === 'prioridade') {
    return copia.sort((a, b) => PESO_PRIORIDADE[a.prioridade] - PESO_PRIORIDADE[b.prioridade])
  }

  // 'recente' (padrão): `b - a` deixa a mais nova (criada por último) primeiro.
  return copia.sort((a, b) => new Date(b.criadoEm) - new Date(a.criadoEm))
}

/**
 * Leitura das tarefas do usuário logado, já filtradas e ordenadas — mesmo
 * padrão do Lythra (`useFeed`): busca, filtro e ordenação client-side, sobre
 * uma lista pequena, dentro do próprio hook (não tem sentido criar um
 * parâmetro de query pro service pra isto).
 *
 * Busca com mínimo de 3 caracteres preservada da versão anterior do app —
 * era um comportamento que já funcionava bem, não uma decisão desta fase.
 * @param {{ busca?: string, status?: 'todas'|'pendente'|'concluida', prioridade?: 'todas'|'baixa'|'media'|'alta'|'urgente', ordenarPor?: 'recente'|'prazo'|'prioridade' }} filtros
 */
function useTasks(filtros = {}) {
  // Quem está logado: só as tarefas dele serão buscadas.
  const { usuario } = useAuth()
  // Desestrutura os filtros já com valores padrão (usados se não vierem).
  const { busca = '', status = 'todas', prioridade = 'todas', ordenarPor = 'recente' } = filtros

  // Função de busca entregue ao `useAsync`. `useCallback` mantém a MESMA função
  // enquanto as dependências (abaixo) não mudam; quando muda um filtro, a
  // função é recriada e o `useAsync` busca de novo automaticamente.
  const buscar = useCallback(async () => {
    const tasks = await taskService.listarPorUsuario(usuario.id)
    // Termo da busca normalizado: sem espaços nas pontas e em minúsculas.
    const termo = busca.trim().toLowerCase()

    // Mantém só as tarefas que passam nos TRÊS filtros ao mesmo tempo.
    const filtradas = tasks.filter((task) => {
      // Busca só vale com 3+ letras; abaixo disso, todas passam.
      const bateBusca = termo.length < 3 || task.titulo.toLowerCase().includes(termo)
      // 'todas' = não filtra por este critério.
      const bateStatus = status === 'todas' || task.status === status
      const batePrioridade = prioridade === 'todas' || task.prioridade === prioridade
      return bateBusca && bateStatus && batePrioridade
    })

    return ordenar(filtradas, ordenarPor)
  }, [usuario.id, busca, status, prioridade, ordenarPor])

  // Devolve `{ dado, carregando, erro, recarregar }`.
  return useAsync(buscar)
}

export { useTasks }
