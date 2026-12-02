// eslint.config.js — regras do ESLint, o "corretor" que analisa o código e
// avisa sobre erros comuns (variável não usada, hook chamado no lugar errado...)
// quando rodamos `npm run lint`.

// Conjunto de regras recomendadas pelo próprio ESLint para JavaScript.
import js from '@eslint/js'
// Lista de variáveis globais conhecidas (`window`, `document`, `localStorage`...)
// para o ESLint não reclamar que elas "não foram definidas".
import globals from 'globals'
// Regras das "Regras dos Hooks" do React (ex.: hooks só no topo do componente).
import reactHooks from 'eslint-plugin-react-hooks'
// Regra que garante que arquivos de componente exportem só componentes, para o
// Fast Refresh do Vite funcionar direito.
import reactRefresh from 'eslint-plugin-react-refresh'

// O ESLint 9 usa um array: cada objeto é um bloco de configuração.
export default [
  // Bloco 1: pastas ignoradas. `dist` é o código gerado pelo build — não é
  // código nosso, não faz sentido analisar.
  { ignores: ['dist'] },

  // Bloco 2: regras principais, valem para todos os arquivos .js e .jsx.
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      // Versão do JavaScript usada para reconhecer as variáveis globais.
      ecmaVersion: 2020,
      // Libera as globais do navegador (`window`, `document`...).
      globals: globals.browser,
      parserOptions: {
        // Aceita a sintaxe mais moderna do JavaScript.
        ecmaVersion: 'latest',
        // Aceita JSX (o HTML dentro do JavaScript).
        ecmaFeatures: { jsx: true },
        // Usamos `import`/`export` (módulos ES), não `require`.
        sourceType: 'module',
      },
    },
    // Registra os plugins com o nome que usaremos nas regras abaixo.
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      // Espalha (`...`) as regras recomendadas dentro deste objeto de regras.
      ...js.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      // Variável declarada e nunca usada é erro — EXCETO se o nome começar com
      // letra maiúscula ou `_` (componentes usados só como tag JSX, como
      // `<Icon />`, o ESLint puro não enxerga como "uso").
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
      // Só avisa (não quebra) se um arquivo de componente exportar algo que
      // não seja componente; constantes simples são permitidas.
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
    },
  },

  // Bloco 3: exceção só para a pasta de Context.
  {
    // `context/*.jsx` exporta o Provider (componente) + o hook de consumo
    // (`useAuth`) no mesmo arquivo, de propósito — é a convenção fechada de
    // toda a camada de Context do projeto, não um export solto por engano.
    files: ['src/context/**/*.jsx'],
    rules: {
      'react-refresh/only-export-components': [
        'warn',
        // Aqui, além de constantes, o nome `useAuth` também é permitido.
        { allowConstantExport: true, allowExportNames: ['useAuth'] },
      ],
    },
  },
]
