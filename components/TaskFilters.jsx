// Ícone de lupa da caixa de busca.
import { Search } from 'lucide-react'

import { Input } from './Input'
import { Select } from './Select'
// Estilos exclusivos dos filtros (CSS Module).
import styles from '../styles/components/TaskFilters.module.css'

/**
 * Controlado por quem chama (`TasksPage`, dona do estado `filtros`) — este
 * componente não guarda nenhum estado próprio, só repassa mudanças via
 * `onChangeFiltros` (patch parcial, mesmo espírito de `taskService.atualizar`:
 * só o que mudou, não o objeto inteiro reconstruído à mão em cada campo).
 *
 * Ícone de busca posicionado por cima do `Input` (não uma prop nova em
 * `Input`) — é o único lugar do app que precisa disso hoje; virar uma opção
 * genérica do componente-base seria complexidade que nenhum outro campo
 * (email, senha, título de tarefa) usaria.
 * @param {{ filtros: object, onChangeFiltros: (patch: object) => void }} props
 */
function TaskFilters({ filtros, onChangeFiltros }) {
  return (
    <div className={styles.wrapper}>
      {/* Caixa de busca: a lupa é posicionada por cima do campo via CSS. */}
      <div className={styles.buscaWrapper}>
        <Search className={styles.buscaIcon} size={16} aria-hidden="true" />
        <Input
          placeholder="Pesquisar tarefas (mínimo 3 letras)..."
          // Sem <label> visível, o `aria-label` dá um nome ao campo para leitores de tela.
          aria-label="Pesquisar tarefas"
          // Campo controlado: o valor vem de `filtros` (estado da TasksPage).
          value={filtros.busca}
          // Avisa a página só do campo que mudou (patch parcial).
          onChange={(evento) => onChangeFiltros({ busca: evento.target.value })}
          className={styles.busca}
        />
      </div>
      <div className={styles.selects}>
        {/* Filtro por status. */}
        <Select
          value={filtros.status}
          onChange={(evento) => onChangeFiltros({ status: evento.target.value })}
          aria-label="Filtrar por status"
        >
          <option value="todas">Todos os status</option>
          <option value="pendente">Pendentes</option>
          <option value="concluida">Concluídas</option>
        </Select>
        {/* Filtro por prioridade. */}
        <Select
          value={filtros.prioridade}
          onChange={(evento) => onChangeFiltros({ prioridade: evento.target.value })}
          aria-label="Filtrar por prioridade"
        >
          <option value="todas">Todas as prioridades</option>
          <option value="urgente">Urgente</option>
          <option value="alta">Alta</option>
          <option value="media">Média</option>
          <option value="baixa">Baixa</option>
        </Select>
        {/* Critério de ordenação da lista. */}
        <Select
          value={filtros.ordenarPor}
          onChange={(evento) => onChangeFiltros({ ordenarPor: evento.target.value })}
          aria-label="Ordenar por"
        >
          <option value="recente">Mais recentes</option>
          <option value="prazo">Prazo mais próximo</option>
          <option value="prioridade">Prioridade</option>
        </Select>
      </div>
    </div>
  )
}

export { TaskFilters }
