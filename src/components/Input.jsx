// `forwardRef` permite que o componente pai (ex.: React Hook Form) receba a
// referência (`ref`) do `<input>` DENTRO deste componente. Sem isso, o `ref`
// pararia no componente e a biblioteca não conseguiria ler o campo.
import { forwardRef } from 'react'
// Estilos exclusivos do campo de texto (CSS Module).
import styles from '../styles/components/Input.module.css'

/**
 * Campo de texto do Design System: rótulo + `<input>` + mensagem de erro.
 * Props: `label` (texto do rótulo), `id` (liga rótulo e campo), `error`
 * (mensagem de erro), `className` (classe extra) e qualquer outra prop nativa
 * de `<input>` (`type`, `value`, `onChange`, `placeholder`...) via `...props`.
 */
const Input = forwardRef(function Input({ label, id, error, className = '', ...props }, ref) {
  return (
    <div className={styles.field}>
      {/* O rótulo só é desenhado se `label` foi informado. `htmlFor` = `id` do
       * campo: clicar no rótulo foca o input e leitores de tela associam os dois. */}
      {label ? (
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
      ) : null}
      <input
        ref={ref}
        id={id}
        // `!!error` converte o texto do erro em true/false; leitores de tela
        // anunciam que o campo é inválido.
        aria-invalid={!!error}
        // Junta a classe base, a classe de erro (só se houver erro) e a extra.
        className={`${styles.input} ${error ? styles.inputError : ''} ${className}`}
        // Repassa todas as outras props para o `<input>` nativo.
        {...props}
      />
      {/* Mensagem de erro logo abaixo do campo; `role="alert"` a anuncia. */}
      {error ? (
        <span role="alert" className={styles.errorText}>
          {error}
        </span>
      ) : null}
    </div>
  )
})

export { Input }
