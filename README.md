# ToDo List

Aplicação web de organização de tarefas feita com **React 19 + Vite**. Tem cadastro e login,
tarefas com prioridade e prazo, busca e filtros, um painel de resumo e um painel de analytics
de produtividade — tudo rodando **100% no navegador**, sem servidor: os dados ficam no
`localStorage` e a camada de serviços foi desenhada para, no futuro, trocar o `localStorage` por
uma API real sem mexer nas telas.

Projeto de estudo do curso **Desenvolvedor Full Stack (SENAC)**. O código é comentado em
português, linha a linha, para servir de material de aula.

## Sumário

- [Acesso rápido](#acesso-rápido)
- [Funcionalidades](#funcionalidades)
- [Telas e rotas](#telas-e-rotas)
- [Tecnologias](#tecnologias)
- [Como executar](#como-executar)
- [Arquitetura](#arquitetura)
- [Modelo de dados](#modelo-de-dados)
- [Design system](#design-system)
- [Acessibilidade](#acessibilidade)
- [Deploy](#deploy)
- [Verificação e qualidade](#verificação-e-qualidade)
- [Limitações conhecidas](#limitações-conhecidas)
- [Roadmap](#roadmap)
- [Documentação complementar](#documentação-complementar)
- [Contribuindo](#contribuindo)
- [Licença](#licença)
- [Autor](#autor)

## Acesso rápido

Já existe uma conta de demonstração com 4 tarefas de exemplo:

| Campo | Valor |
|---|---|
| E-mail | `demo@todolist.com` |
| Senha | `demo123` |

Você também pode criar sua própria conta em `/cadastro`. Cada conta enxerga **só as próprias
tarefas**.

> As datas das tarefas da conta demo são fixas (janeiro de 2026). Dependendo do dia em que você
> abrir o app, as pendentes com prazo aparecerão como **atrasadas** — isso é esperado e é uma boa
> forma de ver o destaque de atraso funcionando.

## Funcionalidades

### Conta e sessão
- **Cadastro** com nome, e-mail, senha (mínimo 6 caracteres), confirmação de senha e aceite dos
  **termos de uso** (abertos em um modal). E-mail duplicado é recusado com mensagem clara.
- **Login** com validação de campos e mensagem para credenciais incorretas.
- **Sessão persistente**: ao recarregar a página, a pessoa continua logada.
- **Sair** pela barra lateral, que leva de volta ao login.
- **Recuperar senha** (simulado): valida o formato do e-mail e mostra a confirmação, sem revelar
  se o e-mail existe.
- **Rotas protegidas**: quem não está logado é redirecionado para `/login` ao tentar abrir o
  painel, as tarefas ou o analytics.

### Tarefas (`/tasks`)
- **Criar** com título, prioridade (`baixa`, `media`, `alta`, `urgente`) e prazo opcional.
- **Editar** título, prioridade e prazo em um **modal**, reaproveitando o mesmo formulário da criação.
- **Concluir e reabrir** com um clique na caixa de seleção.
- **Excluir** com **confirmação** em modal (a ação não pode ser desfeita).
- **Busca** por texto no título (a partir de 3 letras, sem diferenciar maiúsculas/minúsculas).
- **Filtros** por status (todas / pendentes / concluídas) e por prioridade.
- **Ordenação** por mais recentes, prazo mais próximo (sem prazo vai para o fim) ou prioridade
  (urgente primeiro).
- **Destaque de atraso**: tarefa pendente com prazo anterior a hoje aparece em vermelho, com ícone
  de alerta. Uma tarefa que vence hoje ainda não conta como atrasada.
- **Estados vazios** diferentes para "nenhuma tarefa ainda" e "nenhum resultado para o filtro".

### Painel (`/dashboard`)
- Saudação com o primeiro nome da pessoa.
- Quatro cartões de resumo: **Total**, **Pendentes**, **Concluídas** e **Atrasadas**.
- Lista das **5 próximas tarefas pendentes** por prazo, com atalho "Ver todas".

### Analytics (`/analytics`)
- **Taxa de conclusão** (concluídas ÷ total, em %).
- **Concluídas nos últimos 7 dias**.
- Gráfico de barras verticais **"Concluídas por dia"** e gráfico de barras horizontais
  **"Pendentes por prioridade"** — desenhados só com CSS, sem biblioteca de gráficos.

### Páginas públicas
- **Landing** com capa, funcionalidades, benefícios, chamada final e rodapé.
- **Sobre** com os conceitos de React praticados no projeto.
- **404** para qualquer endereço desconhecido.

## Telas e rotas

| Rota | Página | Acesso |
|---|---|---|
| `/` | Landing | Público |
| `/login` | Entrar | Público |
| `/cadastro` | Criar conta | Público |
| `/recuperar-senha` | Recuperar senha (simulado) | Público |
| `/sobre` | Sobre a aplicação | Público |
| `*` | Página não encontrada (404) | Público |
| `/dashboard` | Painel de resumo | **Logado** |
| `/tasks` | Gerenciar tarefas | **Logado** |
| `/analytics` | Estatísticas de produtividade | **Logado** |

As rotas são definidas como um array de dados em
[`src/routes/routeConfig.jsx`](src/routes/routeConfig.jsx), com **dois ramos**:

- **Público** — envolvido por `PublicLayout` (cabeçalho com Início / Sobre / Entrar).
- **Privado** — passa primeiro por `RequireAuth` (a guarda) e depois por `AuthenticatedLayout`
  (barra lateral com Painel / Tarefas / Analytics / Sair).

Cada ramo tem a sua própria tela de erro (`RouteErrorBoundary`), exibida se algum componente da
rota lançar um erro durante a renderização.

## Tecnologias

| Tecnologia | Versão | Para que serve aqui |
|---|---|---|
| [React](https://react.dev) | 19.1 | Biblioteca de interface (componentes, hooks, Context) |
| [Vite](https://vite.dev) | 6.3 | Servidor de desenvolvimento e build |
| [React Router](https://reactrouter.com) | 7.6 | Roteamento (`createBrowserRouter`, rotas aninhadas, guarda de rota) |
| [React Hook Form](https://react-hook-form.com) | 7.85 | Formulários de tarefa e de recuperar senha |
| [Zod](https://zod.dev) | 4.4 | Esquemas de validação dos formulários |
| [@hookform/resolvers](https://github.com/react-hook-form/resolvers) | 5.9 | Liga o Zod ao React Hook Form |
| [lucide-react](https://lucide.dev) | 1.33 | Ícones de linha |
| CSS Modules | — | Estilos isolados por componente (nativo do Vite) |
| [ESLint](https://eslint.org) | 9.27 | Análise estática (`eslint.config.js`, formato "flat") |

Não há TypeScript: o projeto é JavaScript puro, de propósito, para ficar acessível a quem está
começando. O Tailwind CSS ainda está instalado por causa de um arquivo legado
(`src/index.css`), mas **os componentes usam CSS Modules** — veja
[Limitações conhecidas](#limitações-conhecidas).

## Como executar

### Pré-requisitos

- **Node.js 18 ou superior** (o Vite 6 exige `^18 || ^20 || >=22`; o projeto foi testado com Node 24)
- **npm** (já vem com o Node)

### Instalação

```bash
# 1. Clone o repositório e entre na pasta
git clone <url-do-repositorio>
cd todo-list

# 2. Instale as dependências
npm install

# 3. Suba o servidor de desenvolvimento
npm run dev
```

Abra `http://localhost:5173` no navegador e entre com a [conta de demonstração](#acesso-rápido).

### Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento com recarga automática |
| `npm run build` | Gera a versão de produção na pasta `dist/` |
| `npm run preview` | Serve localmente a versão gerada por `build`, para conferir antes do deploy |
| `npm run lint` | Roda o ESLint em todo o projeto |

### Problemas comuns

| Sintoma | Causa provável e solução |
|---|---|
| `Could not resolve "./context/AuthContext"` no build | A pasta `src/context/` não está no projeto. Ela contém `AuthContext.jsx` e `authStorage.js` e é importada por várias telas. |
| A porta 5173 já está em uso | Use outra porta: `npm run dev -- --port 3000`. |
| Dados "estranhos" ou conta que sumiu | Os dados vivem no `localStorage` do navegador. Veja [como zerar os dados](#zerar-os-dados). |
| Página em branco ao abrir uma rota direto no deploy | O servidor precisa devolver `index.html` para todas as rotas. Veja [Deploy](#deploy). |
| O `npm run lint` passa, mas o build falha | Esperado: o lint **não** confere se os imports existem. Rode sempre `npm run build` também. |

## Arquitetura

A regra central: **as telas nunca tocam no `localStorage`**. Elas conversam com hooks, os hooks
com os serviços, e só o `mockStorage.js` sabe onde os dados realmente ficam.

```mermaid
flowchart TD
    subgraph UI["Interface"]
        P["pages/<br/>Dashboard, Tasks, Analytics..."]
        C["components/<br/>TaskCard, TaskForm, Modal..."]
    end
    subgraph LOGICA["Lógica"]
        H["hooks/<br/>useTasks, useCriarTask..."]
        A["context/<br/>AuthProvider, useAuth"]
    end
    subgraph DADOS["Dados"]
        S["services/<br/>taskService, usuarioService"]
        M["mockStorage.js"]
        L[("localStorage")]
    end
    P --> C
    P --> H
    C --> H
    H --> A
    H --> S
    A --> S
    S --> M
    M --> L
```

Por que isso importa: quando existir uma API de verdade, **só o interior de cada
`services/*.js` muda** (as funções passam a usar `fetch()`). A assinatura que hooks e páginas
consomem continua igual, então nada fora de `services/` precisa ser tocado. 

### Estrutura de pastas

```
todo-list/
├── index.html                  # Página única; o React desenha tudo dentro de #root
├── vite.config.js              # Configuração do Vite (plugins React e Tailwind)
├── eslint.config.js            # Regras do ESLint
├── vercel.json                 # Reescrita de rotas para SPA no deploy
├── package.json
└── src/
    ├── main.jsx                # Ponto de entrada: monta <App /> no #root
    ├── App.jsx                 # Raiz: <AuthProvider> envolvendo as rotas
    ├── index.css               # CSS legado do Tailwind (ver limitações)
    │
    ├── routes/
    │   ├── AppRoutes.jsx       # Cria o roteador uma única vez
    │   ├── routeConfig.jsx     # Árvore de rotas (público x privado)
    │   └── guards/
    │       └── RequireAuth.jsx # Guarda: sem sessão, vai para /login
    │
    ├── context/
    │   ├── AuthContext.jsx     # AuthProvider + useAuth (usuario, login, logout, cadastrar)
    │   └── authStorage.js      # Lembra o id do usuário logado no localStorage
    │
    ├── pages/                  # Uma página por rota (páginas "finas": só compõem)
    │   ├── LandingPage.jsx  LoginPage.jsx  CadastroPage.jsx  RecuperarSenhaPage.jsx
    │   ├── SobrePage.jsx    NotFoundPage.jsx
    │   └── DashboardPage.jsx  TasksPage.jsx  AnalyticsPage.jsx
    │
    ├── components/
    │   ├── PublicLayout.jsx  AuthenticatedLayout.jsx   # "Molduras" das rotas
    │   ├── Header.jsx  Sidebar.jsx                     # Navegação pública / privada
    │   ├── Landing{Hero,Features,Benefits,CTA,Footer}.jsx
    │   ├── LoginForm.jsx  CadastroForm.jsx  RecuperarSenhaForm.jsx
    │   ├── TaskForm.jsx  TaskCard.jsx  TaskList.jsx  TaskFilters.jsx
    │   ├── StatCard.jsx  PriorityBadge.jsx
    │   ├── Button.jsx  Input.jsx  Select.jsx  Badge.jsx  Card.jsx   # Design system
    │   ├── Modal.jsx  TermosDeUsoModal.jsx
    │   └── EmptyState.jsx  PageStateBoundary.jsx  RouteErrorBoundary.jsx
    │
    ├── hooks/
    │   ├── useAsync.js         # Base de toda leitura: { dado, carregando, erro, recarregar }
    │   ├── useTasks.js         # Lê, filtra e ordena as tarefas do usuário logado
    │   └── useCriarTask.js  useAtualizarTask.js  useExcluirTask.js  # Escrita
    │
    ├── services/
    │   ├── mockStorage.js      # ÚNICO arquivo que toca o localStorage
    │   ├── taskService.js      # listarPorUsuario, criar, atualizar, remover
    │   └── usuarioService.js   # buscarPorId, verificarCredenciais, criar
    │
    ├── utils/
    │   └── tasks.js            # formatarPrazo e estaAtrasada (fuso horário tratado)
    │
    └── styles/
        ├── index.css           # Importa todos os tokens
        ├── tokens/             # colors, typography, spacing, effects, breakpoints
        ├── components/         # Um .module.css por componente
        └── pages/              # Um .module.css por página
```

### Autenticação

A sessão guarda **apenas o id** do usuário (`todolist:sessao`). Ao abrir o app, o
`AuthProvider` lê esse id e busca o usuário completo; enquanto isso, `carregando` fica `true`, e
a guarda `RequireAuth` espera em vez de mandar para o login alguém que na verdade já estava
logado.

```mermaid
sequenceDiagram
    actor U as Pessoa
    participant LF as LoginForm
    participant AC as AuthContext
    participant US as usuarioService
    participant AS as authStorage
    U->>LF: e-mail e senha
    LF->>AC: login(email, senha)
    AC->>US: verificarCredenciais(email, senha)
    US-->>AC: usuário ou null
    alt credenciais válidas
        AC->>AS: persistirUsuarioId(id)
        AC-->>LF: usuário
        LF->>U: navega para /dashboard
    else credenciais inválidas
        AC-->>LF: null
        LF->>U: "E-mail ou senha incorretos."
    end
```

Duas decisões deliberadas:

- **Credencial errada não é exceção.** `login` devolve `null`; quem chamou decide a mensagem.
  Já `cadastrar` **lança erro** para e-mail duplicado, porque ali é uma falha de verdade.
- **Sair não navega manualmente.** `logout()` só limpa a sessão; quem redireciona para `/login`
  é o `RequireAuth`, reagindo à mudança de `autenticado`. Tentar navegar na mão perde a corrida
  contra a guarda.

### Leitura e escrita de dados

- **Leitura** — `useAsync(funcao)` executa uma função assíncrona e devolve
  `{ dado, carregando, erro, recarregar }`. Ele ignora respostas que chegam depois de o
  componente desmontar ou de uma busca mais nova ter substituído a anterior. `useTasks(filtros)`
  é construído sobre ele: busca as tarefas do usuário logado e aplica filtro e ordenação no
  próprio hook (a lista é pequena).
- **Escrita** — `useCriarTask`, `useAtualizarTask` e `useExcluirTask` devolvem
  `{ acao, enviando, erro }`. `useAtualizarTask` serve tanto para editar quanto para
  concluir/reabrir, porque é sempre "atualiza estes campos".
- **Estados de tela** — `PageStateBoundary` decide entre "carregando", "erro com botão de tentar
  de novo" e o conteúdo. `EmptyState` cuida das listas vazias.

O `mockStorage.js` simula a espera de uma rede real com `delay()` (200 a 400 ms por chamada),
para que os estados de "carregando" apareçam e você já se acostume a programá-los.

### Convenções de código

- Componentes e hooks com `export { Nome }` (exportação nomeada) e funções declaradas com `function`.
- Nomes de domínio em português (`taskService`, `aoSubmeter`, `temFiltroAtivo`); manipuladores de
  evento começam com `ao` (`aoSalvar`, `aoAlternarStatus`).
- Cada componente tem um CSS Module com o mesmo nome em `src/styles/components/`; cada página, em
  `src/styles/pages/`. No JSX: `import styles from '...module.css'` e `className={styles.classe}`.
- Ícones dos componentes vêm de `lucide-react`. Como um componente só vira tag JSX se começar com
  maiúscula, o padrão é `const Icon = icon` antes do `return`.
- Comentários em português explicando o que o código faz e por quê.

## Modelo de dados

### Usuário (`usuarioService`)

| Campo | Tipo | Observação |
|---|---|---|
| `id` | `string` | Ex.: `usuario-1699999999999-x7f2a9k` |
| `nome` | `string` | |
| `email` | `string` | Único, comparado sem diferenciar maiúsculas/minúsculas |
| `senha` | `string` | **Texto puro** — só didático, veja [limitações](#limitações-conhecidas) |
| `criadoEm` | `string` | Data ISO 8601 |

### Tarefa (`taskService`)

| Campo | Tipo | Observação |
|---|---|---|
| `id` | `string` | Ex.: `task-1699999999999-x7f2a9k` |
| `usuarioId` | `string` | Dono da tarefa; cada pessoa só vê as próprias |
| `titulo` | `string` | Obrigatório |
| `status` | `'pendente' \| 'concluida'` | Toda tarefa nasce `pendente` |
| `prioridade` | `'baixa' \| 'media' \| 'alta' \| 'urgente'` | Padrão do formulário: `media` |
| `prazo` | `string \| null` | Só a data (`AAAA-MM-DD`), sem hora; `null` = sem prazo |
| `criadoEm` | `string` | Data ISO 8601 |
| `atualizadoEm` | `string` | Data ISO 8601 |
| `concluidoEm` | `string \| null` | Definido **só** por `taskService.atualizar` ao concluir; volta a `null` ao reabrir. Alimenta o Analytics. |

### Onde os dados ficam

| Chave no `localStorage` | Conteúdo |
|---|---|
| `todolist:mock:usuarios` | Lista de usuários |
| `todolist:mock:tasks` | Lista de tarefas de todos os usuários |
| `todolist:sessao` | Id do usuário logado |

Na primeira leitura de cada coleção, o `mockStorage` a **semeia** com os dados de exemplo
(a conta demo e suas 4 tarefas).

### Zerar os dados

No navegador, abra as Ferramentas do Desenvolvedor (F12) → aba **Console** e rode:

```js
localStorage.clear()
```

Recarregue a página: tudo volta ao estado inicial, só com a conta demo.

### Nota sobre datas

O prazo é guardado como `AAAA-MM-DD`. Criar a data com `new Date('2026-01-05')` interpreta o valor
como **meia-noite em UTC**, o que em fusos negativos (como o do Brasil) exibe o **dia anterior**.
Por isso `utils/tasks.js` monta a data com `T00:00:00` (sem o `Z`), que o JavaScript entende como
meia-noite no horário **local**. As duas funções (`formatarPrazo` e `estaAtrasada`) ficam num só
lugar para que nenhuma cópia divergente reintroduza o bug.

## Design system

O visual segue a paleta **"clay"** (tons terrosos quentes, superfícies em relevo), com tema claro.
Todos os valores vivem como **variáveis CSS** em `src/styles/tokens/` e são usados em todo o
projeto com `var(--nome)` — para trocar uma cor do app inteiro, só um arquivo muda.

| Arquivo | Conteúdo |
|---|---|
| `colors.css` | Neutros (`--background`, `--surface`, `--on-surface`...), marca (`--primary` coral `#ef8c6f`, `--secondary` sálvia `#8fb894`, `--accent` âmbar `#f3c267`, `--danger` `#e2777a`) e aliases semânticos |
| `typography.css` | Fontes do sistema, escala de tamanhos (`--text-xs` a `--text-3xl`), alturas de linha e pesos |
| `spacing.css` | Escala de espaços em grade de 4px (`--space-1` a `--space-20`) e larguras máximas |
| `effects.css` | Raios, sombras "clay" em par (uma clara e uma escura), durações de transição, reset global e contorno de foco |
| `breakpoints.css` | Referência dos pontos de quebra: 768px (tablet) e 1024px (desktop) |

**Componentes base:** `Button` (variantes `primary`, `secondary`, `ghost`, `danger`; tamanhos
`sm`, `md`, `lg`), `Input`, `Select`, `Badge`, `Card`, `Modal`, `EmptyState` e `StatCard`.

**Responsivo, mobile primeiro:** o CSS base é o do celular, e os `@media (min-width: 768px)`
acrescentam o layout maior. Na área logada, a navegação é uma **barra fixa no rodapé** no
celular e vira uma **coluna lateral** de 220px a partir do tablet. Os pontos de quebra são
escritos por extenso em cada `@media`, porque variáveis CSS não funcionam dentro da condição de
uma media query.

## Acessibilidade

- **Link "Pular para o conteúdo"** no início de cada layout, visível ao navegar por Tab.
- **Foco visível** com contorno em todos os elementos interativos.
- **Rótulos associados** aos campos (`label` + `id`; o formulário de tarefa usa `useId` para não
  repetir ids quando aparece duas vezes na tela).
- **Mensagens de erro** com `role="alert"`, anunciadas por leitores de tela.
- **Botões só com ícone** têm `aria-label`; ícones decorativos têm `aria-hidden`.
- **Modal** com `role="dialog"`, `aria-modal` e `aria-labelledby`, fecha com `Esc`, move o foco
  para dentro ao abrir e o devolve ao elemento de origem ao fechar.
- **Hierarquia de títulos** coerente: um `h1` por página; o estado vazio dentro do painel usa `h3`
  porque já está sob um `h2`.
- **Gráficos** expostos como uma única imagem (`role="img"` com descrição).

## Deploy

O app é uma **SPA** (página única): quem entra direto em `/tasks`, por exemplo, precisa receber o
`index.html`, e o React Router decide o que desenhar. O arquivo [`vercel.json`](vercel.json) já
faz essa reescrita para a **Vercel**:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

Para publicar: conecte o repositório à Vercel (ela detecta o Vite) ou rode `npm run build` e
publique a pasta `dist/`. Em outro serviço de hospedagem, configure a mesma regra de reescrita —
sem ela, recarregar a página em uma rota que não seja `/` resulta em erro 404 do servidor.

## Verificação e qualidade

Não há suíte de testes automatizados configurada. A verificação hoje é:

```bash
npm run lint    # análise estática
npm run build   # confere também se todos os imports resolvem
```

E um roteiro manual (com a conta demo) que cobre o app inteiro:

1. Abrir `/dashboard` deslogado → deve redirecionar para `/login`.
2. Entrar com senha errada → mensagem de erro; entrar com `demo@todolist.com` / `demo123` → `/dashboard`.
3. Recarregar a página → continua logado.
4. Em `/tasks`: ver as 4 tarefas com prioridade e a marcação de atraso.
5. Criar, editar (modal), concluir/reabrir e excluir (com confirmação) uma tarefa.
6. Testar busca (3+ letras), filtros de status e prioridade e as três ordenações.
7. Conferir `/dashboard` (contagens e próximas tarefas) e `/analytics` (taxa e gráficos).
8. Sair → volta ao `/login`.
9. Cadastrar uma conta nova (exige aceitar os termos) → ela começa **sem tarefas**; tentar cadastrar
   `demo@todolist.com` de novo → erro de e-mail duplicado.
10. Abrir `/recuperar-senha`, `/sobre` e um endereço inexistente (404).

## Limitações conhecidas

- **Sem servidor real.** Tudo fica no `localStorage`; limpar os dados do site apaga tudo, e as
  contas não existem em outros navegadores ou dispositivos.
- **Senha em texto puro** no armazenamento local. É aceitável apenas por ser um projeto didático
  sem dados reais; uma API de verdade nunca deve guardar senha assim.
- **Sessão sem token.** A sessão é só o id do usuário; nenhuma chamada envia credencial de
  autenticação. Ao migrar para uma API, isso precisa ser redesenhado (veja o roadmap).
- **Resquício do Tailwind.** `src/index.css` e as dependências `tailwindcss`/`@tailwindcss/vite`
  são do visual antigo (glass morphism). Os componentes atuais não os usam; o arquivo ainda é
  importado por `main.jsx`, e removê-lo exige conferir se algum CSS Module depende do reset dele.
- **Ícone da aba pesado.** `src/assets/checklist.png` tem cerca de 1,7 MB; vale reduzi-lo.
- **Classes CSS sem uso**, marcadas com comentário: `.demo` e `.demoTitulo` (login), `.erroTermos`
  (cadastro) e `.clickable` (`Card`).
- **Sem testes automatizados.**

## Roadmap

A **Fase 9** do roteiro do projeto — preparar o front-end para uma **API em Python** — está
planejada, mas não iniciada. A arquitetura já foi desenhada para isso (camada `services/`
isolada), então a troca é feita por dentro dos serviços:

- Substituir `readCollection`/`writeCollection` por chamadas `fetch()` em `taskService` e
  `usuarioService`, mantendo as mesmas funções assíncronas.
- Trocar a sessão por id por **token** e enviar o cabeçalho de autenticação.
- Migrar o filtro e a ordenação de `useTasks` para o servidor, se a lista crescer.

Os detalhes estão em [`FASE-9-API-PYTHON.md`](FASE-9-API-PYTHON.md) (o que muda no front) e
[`BACKEND-PYTHON-FASTAPI.md`](BACKEND-PYTHON-FASTAPI.md) (como construir a API em FastAPI,
alinhada ao contrato dos serviços atuais).

## Documentação complementar

| Documento | Conteúdo |
|---|---|
| [`TECNOLOGIAS.md`](TECNOLOGIAS.md) | Guia didático das tecnologias do projeto, para uso em aula |
| [`EXPLICACAO-ROTAS-AUTENTICADAS.md`](EXPLICACAO-ROTAS-AUTENTICADAS.md) | Passo a passo dos arquivos de sessão, guarda de rota, layout e Sidebar |
| [`EXPLICACAO-ROTA-DASHBOARD.md`](EXPLICACAO-ROTA-DASHBOARD.md) | Resumo da rota `/dashboard` e dos componentes usados nela |
| [`FASE-9-API-PYTHON.md`](FASE-9-API-PYTHON.md) | Plano de preparação do front para uma API Python |
| [`BACKEND-PYTHON-FASTAPI.md`](BACKEND-PYTHON-FASTAPI.md) | Proposta de arquitetura do backend em FastAPI |

## Contribuindo

Contribuições são bem-vindas:

1. Faça um fork do projeto.
2. Crie uma branch para a sua mudança (`git checkout -b feature/minha-melhoria`).
3. Antes de commitar, rode `npm run lint` **e** `npm run build`.
4. Faça o commit (`git commit -m "descreva a mudança"`) e o push da branch.
5. Abra um Pull Request explicando o que mudou e por quê.

Ao mexer no código, siga as [convenções](#convenções-de-código) do projeto, inclusive os
comentários em português.

## Licença

Este projeto está sob a **Licença MIT**:

```
MIT License

Copyright (c) 2024 Jeremias O Nunes

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Autor

**Jeremias O Nunes** — projeto desenvolvido como estudo de React e tecnologias modernas, com foco
em boas práticas e código limpo e documentado.
