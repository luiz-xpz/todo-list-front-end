// A Landing Page é montada juntando seções (componentes) prontas — cada uma
// tem seu próprio arquivo, JSX e CSS.
import { LandingBenefits } from '../components/LandingBenefits'
import { LandingCTA } from '../components/LandingCTA'
import { LandingFeatures } from '../components/LandingFeatures'
import { LandingFooter } from '../components/LandingFooter'
import { LandingHero } from '../components/LandingHero'

/**
 * Página inicial pública (#1) — só compõe, mesmo padrão de página fina de
 * `Home`/`Sobre`. Cada seção é "full bleed" (gerencia o próprio espaçamento),
 * por isso `PublicLayout.content` não aplica padding nenhum por cima.
 */
function LandingPage() {
  return (
    // `<>...</>` é um "Fragment": agrupa vários elementos sem criar uma
    // <div> extra no HTML (um componente só pode devolver UM elemento raiz).
    <>
      {/* A ordem aqui é a ordem em que as seções aparecem na tela, de cima
       * para baixo: capa → funcionalidades → benefícios → chamada final → rodapé. */}
      <LandingHero />
      <LandingFeatures />
      <LandingBenefits />
      <LandingCTA />
      <LandingFooter />
    </>
  )
}

export { LandingPage }
