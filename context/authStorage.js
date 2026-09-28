// authStorage.js — "lembra" quem está logado, mesmo depois de fechar o navegador.
//
// Assim como `mockStorage.js` é o único arquivo que mexe nos DADOS do
// localStorage, este é o único que mexe na SESSÃO. Separar os dois evita que
// componentes espalhem `localStorage.getItem(...)` pelo projeto inteiro.

// Nome da "gaveta" do localStorage onde a sessão fica guardada. O prefixo
// `todolist:` evita colidir com outras aplicações rodando no mesmo endereço
// (ex.: dois projetos diferentes em `localhost:5173` em momentos distintos).
const CHAVE_SESSAO = 'todolist:sessao'

// Lê o id do usuário que estava logado. Devolve `null` se ninguém estava
// (é o que o `localStorage.getItem` devolve quando a chave não existe).
function lerUsuarioIdPersistido() {
  return localStorage.getItem(CHAVE_SESSAO)
}

// Guarda o id do usuário logado — ou apaga a sessão quando recebe `null`.
// Guardamos SÓ o id (nunca a senha nem o objeto inteiro): assim, ao reabrir
// o app, o usuário é sempre buscado "fresco" no banco em vez de confiarmos em
// uma cópia que pode estar desatualizada.
function persistirUsuarioId(usuarioId) {
  if (usuarioId) {
    localStorage.setItem(CHAVE_SESSAO, usuarioId)
  } else {
    // Sem id = logout: remove a chave para o app "esquecer" a sessão.
    localStorage.removeItem(CHAVE_SESSAO)
  }
}

export { lerUsuarioIdPersistido, persistirUsuarioId }
