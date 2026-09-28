// Ferramentas do "banco falso" (localStorage) e do atraso de rede simulado.
import { delay, generateId, readCollection, writeCollection } from './mockStorage'

// Nome da coleção (a "tabela") onde os usuários ficam guardados.
const COLECAO = 'usuarios'

/**
 * @typedef {Object} Usuario
 * @property {string} id
 * @property {string} nome
 * @property {string} email
 * @property {string} senha - mock apenas, texto puro; uma API real nunca guardaria assim
 * @property {string} criadoEm - data ISO 8601
 */

/** Fixture com 1 conta de demonstração, pra Login já ter algo testável sem
 * precisar cadastrar antes.
 * @type {Usuario[]} */
const usuariosFixture = [
  {
    id: 'usuario-1',
    nome: 'Usuário Demo',
    email: 'demo@todolist.com',
    senha: 'demo123',
    criadoEm: '2026-01-01T00:00:00.000Z',
  },
]

// Lê todos os usuários (semeando a conta demo no primeiro acesso).
function getAll() {
  return readCollection(COLECAO, usuariosFixture)
}

// Procura um usuário pelo id. Devolve `undefined` se não existir. Usado ao
// reabrir o app, para "religar" a sessão salva.
async function buscarPorId(id) {
  await delay(200)
  return getAll().find((usuario) => usuario.id === id)
}

/** Login mockado: devolve o usuário se e-mail/senha conferem, `null` caso
 * contrário — nunca lança erro pra credencial inválida, isso é um fluxo
 * esperado (quem chama decide como mostrar a mensagem), diferente de
 * `criar`, onde e-mail duplicado é uma falha real. */
async function verificarCredenciais(email, senha) {
  await delay(400)
  // E-mail é comparado em minúsculas (`toLowerCase`) para "Demo@..." e
  // "demo@..." serem a mesma conta; a senha é comparada exatamente.
  const usuario = getAll().find(
    (item) => item.email.toLowerCase() === email.toLowerCase() && item.senha === senha,
  )
  // `??` devolve `null` quando `find` não achou nada (`undefined`).
  return usuario ?? null
}

// Cadastra um usuário novo. Aqui, e-mail repetido É um erro de verdade.
async function criar(dados) {
  await delay(400)
  const usuarios = getAll()

  // `some` pergunta: "existe ALGUM usuário com este e-mail?".
  if (usuarios.some((usuario) => usuario.email.toLowerCase() === dados.email.toLowerCase())) {
    throw new Error('Já existe uma conta com este e-mail.')
  }

  // Monta o registro: dados do formulário + id gerado + data de criação.
  const novoUsuario = {
    ...dados,
    id: generateId('usuario'),
    criadoEm: new Date().toISOString(),
  }

  // Grava a lista antiga + o novo usuário no final.
  writeCollection(COLECAO, [...usuarios, novoUsuario])
  return novoUsuario
}

// Objeto que reúne as operações — é isto que o resto do app importa. Quando
// existir uma API real, só o INTERIOR dessas funções muda.
const usuarioService = {
  buscarPorId,
  verificarCredenciais,
  criar,
}

export { usuarioService }
