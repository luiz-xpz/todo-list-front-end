// `Link` navega sem recarregar; `useRouteError` devolve o erro capturado pela rota.
import { Link, useRouteError } from 'react-router-dom'

import { Card } from './Card'
// Reaproveita as CLASSES do botão para o link ter a aparência de um botão.
import buttonStyles from '../styles/components/Button.module.css'
// Estilos exclusivos desta tela de erro (CSS Module).
import styles from '../styles/components/RouteErrorBoundary.module.css'

/**
 * `errorElement` do roteador — se qualquer componente de uma rota lançar um
 * erro durante a renderização, isto aparece no lugar, em vez da tela ficar
 * em branco sem nenhuma pista do que aconteceu. `useRouteError()` é o hook
 * do React Router que devolve o erro capturado.
 */
function RouteErrorBoundary() {
  // O erro que causou a falha da rota.
  const erro = useRouteError()

  // Em desenvolvimento, mostra o erro real no console pra facilitar o debug;
  // em produção a pessoa vê só a mensagem amigável abaixo.
  if (import.meta.env.DEV) console.error(erro)

  return (
    <div className={styles.wrapper}>
      <Card className={styles.card}>
        <h1 className={styles.titulo}>Algo deu errado</h1>
        <p className={styles.descricao}>
          Não foi possível carregar esta página. Tente voltar para o início.
        </p>
        {/* `Link` de verdade (não um `<button onClick={navigate}>`) — é navegação, não uma
         * ação com efeito colateral; mesma decisão já documentada no Lythra. Reaproveita as
         * classes do `Button` (aparência), sem envolver um `<button>` de verdade. */}
        <Link
          to="/"
          className={`${buttonStyles.button} ${buttonStyles.primary} ${buttonStyles.md}`}
        >
          Voltar para o início
        </Link>
      </Card>
    </div>
  )
}

export { RouteErrorBoundary }
