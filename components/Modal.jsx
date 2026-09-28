// Ícone "X" do botão de fechar.
import { X } from 'lucide-react'
// `useEffect`: código que roda ao abrir/fechar; `useId`: gera um id único
// (para ligar o título ao diálogo); `useRef`: guarda uma referência a um
// elemento/valor SEM causar novo desenho da tela.
import { useEffect, useId, useRef } from 'react'
// `createPortal` desenha um elemento em OUTRO lugar do HTML (ver comentário abaixo).
import { createPortal } from 'react-dom'

// Estilos exclusivos do modal (CSS Module).
import styles from '../styles/components/Modal.module.css'

/**
 * Nasce na Fase 5 — 1º consumidor real: editar tarefa e confirmar exclusão
 * em `TaskCard`. Implementado na mão (sem biblioteca), mesmo padrão do
 * Lythra: fecha com `Esc`, foco entra no diálogo ao abrir e volta pro
 * elemento que abriu ao fechar, `role="dialog"` + `aria-modal` +
 * `aria-labelledby`. Sem ciclo de `Tab` preso dentro do modal (focus trap
 * completo) — de propósito, mantém o componente simples; o essencial de
 * acessibilidade (fechar, foco não se perder) já está coberto.
 *
 * `createPortal` pro `document.body`: `TaskCard` abre este `Modal` de
 * DENTRO de um `Card` (glass, `backdrop-filter` no CSS). `backdrop-filter`
 * — assim como `transform`/`filter`/`perspective`/`will-change` — cria um
 * novo *containing block* pros descendentes `position: fixed`, então sem o
 * portal o overlay `inset: 0` do modal ficaria "preso" ao retângulo do
 * card (bem menor que a tela) em vez de cobrir a viewport inteira. Renderizar
 * fora da árvore do `Card` evita esse containing block por completo — é o
 * motivo pelo qual `createPortal` existe e a solução padrão do React pra
 * modal, não uma abstração a mais.
 */
function Modal({ open, onClose, title, children }) {
  // Id único do título: liga o título ao diálogo via `aria-labelledby`.
  const titleId = useId()
  // Referência à caixa do diálogo (para dar foco nela ao abrir).
  const dialogRef = useRef(null)
  // Guarda QUAL elemento tinha o foco antes de abrir, para devolver depois.
  const previouslyFocusedRef = useRef(null)

  useEffect(() => {
    // Modal fechado: não há nada a configurar.
    if (!open) return

    // Memoriza o elemento focado (ex.: o botão que abriu o modal) e move o
    // foco para dentro do diálogo (`?.` evita erro se a referência for nula).
    previouslyFocusedRef.current = document.activeElement
    dialogRef.current?.focus()

    // Fecha o modal ao apertar a tecla Esc.
    function aoTeclar(evento) {
      if (evento.key === 'Escape') onClose()
    }

    // Escuta o teclado na página inteira enquanto o modal está aberto.
    document.addEventListener('keydown', aoTeclar)
    // Cleanup: ao fechar, para de escutar o teclado e devolve o foco ao
    // elemento que abriu o modal.
    return () => {
      document.removeEventListener('keydown', aoTeclar)
      previouslyFocusedRef.current?.focus?.()
    }
  }, [open, onClose])

  // Fechado: não desenha nada.
  if (!open) return null

  return createPortal(
    // Fundo escurecido que cobre a tela; clicar nele fecha o modal.
    <div className={styles.overlay} onClick={onClose}>
      {/* A caixa do diálogo. `role="dialog"` + `aria-modal` avisam leitores de
       * tela que é uma janela modal; `tabIndex={-1}` permite receber foco por
       * código (mas não pelo Tab). */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={styles.dialog}
        // Impede que um clique DENTRO da caixa "suba" até o fundo e feche o modal.
        onClick={(evento) => evento.stopPropagation()}
      >
        <div className={styles.header}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          <button type="button" onClick={onClose} aria-label="Fechar" className={styles.closeButton}>
            <X size={16} aria-hidden="true" />
          </button>
        </div>
        {/* Conteúdo do modal (formulário, texto de confirmação...). */}
        {children}
      </div>
    </div>,
    // Segundo argumento do `createPortal`: ONDE desenhar (direto no <body>).
    document.body,
  )
}

export { Modal }
