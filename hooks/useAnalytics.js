import { useCallback } from 'react' 

import { taskService } from '../services/taskService' 
import { useAsync } from './useAsync' 

function useAnalytics(dias = 7) { 
    const buscar = useCallback(() => taskService.analytics(dias), [dias]) 
    return useAsync(buscar) 
} 
export { useAnalytics }