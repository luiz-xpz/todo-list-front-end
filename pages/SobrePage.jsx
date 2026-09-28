// Ícones de linha da biblioteca lucide-react (cada um é um componente React).
// `Component` e `Route` são NOMES de ícones da biblioteca, não conceitos do React.
import { BarChart3, CheckSquare, Component, Lock, Route, Zap } from 'lucide-react'
import { Card } from '../components/Card'
// Estilos exclusivos desta página (CSS Module).
import styles from '../styles/pages/SobrePage.module.css'

// Os conceitos exibidos como "cartinhas" na página. É uma lista de DADOS: para
// incluir um conceito novo basta acrescentar um objeto aqui, sem mexer no JSX.
// Cada item tem o ícone (a função do componente), um título e uma descrição.
const CONCEITOS = [
  {
    icon: Component,
    titulo: 'Componentização',
    descricao: 'Design system próprio — Button, Input, Card, Modal e outros, reutilizados em todo o app.',
  },
  {
    icon: Zap,
    titulo: 'Hooks',
    descricao: 'useState, useEffect e hooks customizados (useTasks, useAuth, useAsync).',
  },
  {
    icon: Route,
    titulo: 'Roteamento',
    descricao: 'React Router — rotas protegidas pra quem precisa estar logado.',
  },
  {
    icon: Lock,
    titulo: 'Autenticação',
    descricao: 'Sessão via Context API — hoje mockada, pronta pra virar uma API de verdade.',
  },
  {
    icon: CheckSquare,
    titulo: 'Tarefas',
    descricao: 'Prioridade, prazo, busca e filtros — organizar o que importa, não só listar.',
  },
  {
    icon: BarChart3,
    titulo: 'Analytics',
    descricao: 'Taxa de conclusão e evolução ao longo do tempo, num painel de produtividade simples.',
  },
]

// Página "Sobre": apresenta o projeto e os conceitos de React que ele pratica.
function SobrePage() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.cabecalho}>
        <h1 className={styles.titulo}>Sobre esta aplicação</h1>
        <p className={styles.subtitulo}>Conheça mais sobre o projeto</p>
      </div>

      <Card className={styles.card}>
        <p className={styles.descricao}>
          Esta é uma aplicação de lista de tarefas (ToDo List) desenvolvida com React e Vite —
          cadastro e login, tarefas com prioridade e prazo, um painel de resumo e um analytics de
          produtividade. Foi criada com o objetivo de praticar conceitos fundamentais do React:
        </p>

        <div className={styles.grade}>
          {/* Para cada conceito do array, desenha uma cartinha. A desestruturação
           * `({ icon, titulo, descricao })` extrai os campos do objeto direto
           * nos parâmetros da função. */}
          {CONCEITOS.map(({ icon, titulo, descricao }) => {
            // Tag JSX precisa começar com maiúscula: guardamos o ícone em `Icon`.
            const Icon = icon
            return (
              // `key` (o título, que é único) ajuda o React a rastrear cada item.
              <div key={titulo} className={styles.item}>
                <span className={styles.iconWrapper} aria-hidden="true">
                  <Icon size={20} />
                </span>
                <h3 className={styles.itemTitulo}>{titulo}</h3>
                <p className={styles.itemDescricao}>{descricao}</p>
              </div>
            )
          })}
        </div>

        <div className={styles.creditos}>
          <p className={styles.creditosLinha}>
            Desenvolvido por <strong className={styles.creditosNome}>Jeremias O Nunes</strong>
          </p>
          <p className={styles.creditosLinha}>Como parte de um projeto de estudo em React</p>
        </div>
      </Card>
    </div>
  )
}

export { SobrePage }
