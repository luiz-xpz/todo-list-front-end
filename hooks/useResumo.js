import { taskService } from '../services/taskService' 
import { useAsync } from './useAsync' 

function useResumo() { 
    return useAsync(taskService.resumo) 
} 
export { useResumo } 