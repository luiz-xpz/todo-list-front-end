// vite.config.js — configuração do Vite, a ferramenta que roda o servidor de
// desenvolvimento (`npm run dev`) e gera a versão final (`npm run build`).

// `defineConfig` só ajuda o editor a autocompletar as opções — não muda nada
// em tempo de execução.
import { defineConfig } from 'vite'
// Plugin que ensina o Vite a entender JSX e liga o "Fast Refresh" (a página
// atualiza sem perder o estado quando você salva um componente).
import react from '@vitejs/plugin-react'
// Plugin do Tailwind CSS v4 — usado só pelo `src/index.css` legado (ver
// comentário em `main.jsx`); os componentes novos usam CSS Modules.
import tailwindcss from '@tailwindcss/vite'

// Documentação de todas as opções: https://vite.dev/config/
export default defineConfig({
  // Lista de plugins ativos. A ordem importa pouco aqui: cada plugin cuida de
  // um tipo de arquivo diferente (CSS do Tailwind x JSX do React).
  plugins: [tailwindcss(), react()],
})
