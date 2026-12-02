// App.jsx — componente RAIZ: monta as "camadas" globais da aplicação.
// Ordem de fora para dentro: sessão (AuthProvider) → rotas (AppRoutes) → páginas.

// Provedor da sessão: quem está logado, login/logout/cadastro.
import { AuthProvider } from './context/AuthContext'
// Roteador da aplicação: decide qual página mostrar de acordo com a URL.
import { AppRoutes } from './routes/AppRoutes'

// Componente raiz — `AuthProvider` precisa envolver `AppRoutes` (não o
// contrário), porque `RequireAuth` (guarda das rotas privadas), `Sidebar` e as
// páginas, que são renderizados pelas rotas, consomem `useAuth()`.
export default function App() {
  return (
    // Tudo que estiver dentro do provedor consegue chamar `useAuth()`.
    <AuthProvider>
      {/* As rotas ficam DENTRO do provedor, por isso enxergam a sessão. */}
      <AppRoutes />
    </AuthProvider>
  )
}
