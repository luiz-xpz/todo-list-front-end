// main.jsx — PONTO DE ENTRADA da aplicação: é o primeiro arquivo JavaScript
// que o navegador executa (referenciado no `index.html` por
// `<script type="module" src="/src/main.jsx">`).

// StrictMode: modo de desenvolvimento do React que renderiza cada componente
// duas vezes de propósito, para revelar efeitos colaterais escondidos. Não
// afeta a versão final (build).
import { StrictMode } from 'react'
// `createRoot` liga o React a um elemento real da página (a `<div id="root">`).
import { createRoot } from 'react-dom/client'
// CSS legado do Tailwind (fundo em gradiente, classes utilitárias). Importar um
// .css aqui faz o Vite injetá-lo na página.
import './index.css'
// Novo Design System (Fase 1) — convive com o `index.css` do Tailwind acima
// enquanto a migração dos componentes existentes não termina (ver plano de
// adequação). Importado depois: os tokens/reset daqui vencem onde colidem
// com o `@layer base` antigo (ex.: fundo do body).
import './styles/index.css'
// Componente raiz da aplicação (provedor de sessão + rotas).
import App from './App.jsx'

// 1) Encontra a `<div id="root">` do index.html;
// 2) cria a "raiz" do React nela;
// 3) desenha o <App /> lá dentro, envolvido pelo StrictMode.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
