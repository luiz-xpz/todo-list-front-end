// `Link` navega entre rotas sem recarregar a página.
import { Link } from 'react-router-dom'

// Reaproveita a aparência dos botões do Design System (sem usar o componente
// <Button>, porque aqui o elemento é um link, não um botão).
import buttonStyles from '../styles/components/Button.module.css'
// Estilos exclusivos desta seção (CSS Module).
import styles from '../styles/components/LandingHero.module.css'

/**
 * Abertura da Landing — `Link` estilizada com as classes do `Button` (não um
 * `<button onClick={navigate}>`), mesma razão já documentada no Lythra: é
 * navegação de verdade, o elemento certo preserva Ctrl+clique/nova guia.
 *
 * CTA aponta pra `/cadastro` desde a Fase 4 (antes apontava pra `/tasks`,
 * único destino que existia até a Autenticação nascer).
 */
function LandingHero() {
  return (
    // `<section>`: um bloco temático da página (a "capa" da Landing).
    <section className={styles.hero}>
      {/* Etiqueta pequena acima do título. */}
      <span className={styles.badge}>Grátis, sem instalar nada</span>
      {/* O `<h1>` é o título principal da página (só deve existir um por página). */}
      <h1 className={styles.titulo}>Organize suas tarefas. Entenda sua produtividade.</h1>
      <p className={styles.subtitulo}>
        Crie, priorize e acompanhe suas tarefas num só lugar — e enxergue, com dados de verdade,
        como sua rotina está evoluindo.
      </p>
      <div className={styles.acoes}>
        {/* Botão principal: leva ao cadastro. Junta 3 classes do Button: base,
         * variante (primary) e tamanho (lg). */}
        <Link
          to="/cadastro"
          className={`${buttonStyles.button} ${buttonStyles.primary} ${buttonStyles.lg}`}
        >
          Começar agora
        </Link>
        {/* Botão secundário: rola a página até a seção `id="funcionalidades"`
         * (`<a href="#...">` comum, pois é só uma âncora dentro da mesma página). */}
        <a href="#funcionalidades" className={`${buttonStyles.button} ${buttonStyles.secondary} ${buttonStyles.lg}`}>
          Ver como funciona
        </a>
      </div>
    </section>
  )
}

export { LandingHero }
