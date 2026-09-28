// `forwardRef` deixa o componente pai (ex.: React Hook Form) alcançar o
// `<select>` real que está aqui dentro.
import { forwardRef } from 'react'

// Estilos exclusivos da caixa de seleção (CSS Module).
import styles from '../styles/components/Select.module.css'

/**
 * Nasce na Fase 5 (não na Fase 1) — só agora existe um consumidor real:
 * prioridade em `TaskForm` + status/prioridade/ordenação em `TaskFilters`,
 * 4 usos de uma vez. Mesmo motivo de `forwardRef` do `Input`: React Hook Form
 * precisa do `ref` chegando no `<select>` nativo.
 * @param {{ label?: string, id?: string, error?: string, className?: string, children: import('react').ReactNode }} props
 */
const Select = forwardRef(function Select(
  { label, id, error, className = '', children, ...props },
  ref,
) {
  return (
    <div className={styles.field}>
      {/* Rótulo opcional, ligado ao campo pelo `id` (`htmlFor`). */}
      {label ? (
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
      ) : null}
      <select
        ref={ref}
        id={id}
        // Informa a leitores de tela se o valor escolhido é inválido.
        aria-invalid={!!error}
        // Classe base + classe de erro (só quando há erro) + classe extra.
        className={`${styles.select} ${error ? styles.selectError : ''} ${className}`}
        // Repassa as demais props (`value`, `onChange`, `aria-label`...).
        {...props}
      >
        {/* As `<option>` chegam de quem usa o componente. */}
        {children}
      </select>
      {/* Mensagem de erro logo abaixo, anunciada por `role="alert"`. */}
      {error ? (
        <span role="alert" className={styles.errorText}>
          {error}
        </span>
      ) : null}
    </div>
  )
})

export { Select }
