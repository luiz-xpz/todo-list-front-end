// Estilos do cartão (CSS Module): `.card` (a superfície) e `.clickable`.
import styles from '../styles/components/Card.module.css'

/**
 * Superfície "glass" reutilizável — hoje toda montada na mão em cada tela via
 * classe Tailwind `glass-effect` colada em várias `<div>`s diferentes (mesmo
 * efeito, escrito 5+ vezes). Vira este componente único.
 */
function Card({ children, onClick, className = '', ...props }) {
  return (
    // Junta a classe base do cartão com uma classe extra opcional (`className`)
    // que quem usa pode passar para ajustar espaçamento/layout.
    <div
      className={`${styles.card} ${className}`}
      onClick={onClick}
      // Repassa qualquer outra prop (ex.: `role`, `aria-label`) para a <div>.
      {...props}
    >
      {/* O conteúdo do cartão vem de quem o usa. */}
      {children}
    </div>
  )
}

export { Card }
