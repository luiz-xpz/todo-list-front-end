// Ícone de "check" (✓) da biblioteca lucide-react.
import { Check } from 'lucide-react'

// Moldura em "vidro" reutilizável.
import { Card } from './Card'
// Estilos exclusivos desta seção (CSS Module).
import styles from '../styles/components/LandingBenefits.module.css'

// Lista de benefícios como DADOS: para incluir/remover um benefício basta
// editar este array, sem mexer no JSX abaixo.
const BENEFICIOS = [
  'Nunca mais esqueça um prazo importante',
  'Foque primeiro no que tem prioridade alta',
  'Veja sua produtividade evoluir com dados reais',
  'Simples desde o primeiro uso, sem curva de aprendizado',
]

// Seção "Por que usar" da Landing Page.
function LandingBenefits() {
  return (
    <section className={styles.secao}>
      <Card className={styles.card}>
        <h2 className={styles.titulo}>Por que usar o ToDo List</h2>
        <ul className={styles.lista}>
          {/* Para cada texto do array, gera um item de lista. O próprio texto
           * serve de `key` (é único), ajudando o React a rastrear cada <li>. */}
          {BENEFICIOS.map((beneficio) => (
            <li key={beneficio} className={styles.item}>
              {/* Bolinha com o ✓ — decorativa, por isso `aria-hidden`. */}
              <span className={styles.check} aria-hidden="true">
                <Check size={14} strokeWidth={3} />
              </span>
              {beneficio}
            </li>
          ))}
        </ul>
      </Card>
    </section>
  )
}

export { LandingBenefits }
