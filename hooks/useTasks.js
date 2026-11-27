import { useCallback } from 'react' 
import { useAsync } from './useAsync'
import { taskService } from '../services/taskService' 

function useTasks(filtros = {}) { 
  const { busca = '', status = 'todas', prioridade = 'todas', ordenarPor = 'recente', limite } = filtros 
  const termo = busca.trim() 
  const buscaEfetiva = termo.length >= 3 ? termo : '' 
  
  const buscar = useCallback( 
    () => taskService.listar({ busca: buscaEfetiva, status, prioridade, ordenarPor, limite }), 
    [buscaEfetiva, status, prioridade, ordenarPor, limite], 
  ) 
  
  const { dado, ...estado } = useAsync(buscar) 
  return { ...estado, dado: dado?.itens ?? null, total: dado?.total ?? 0 } 
} 
  
export { useTasks }