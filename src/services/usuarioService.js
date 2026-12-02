import { ErroHttp, requisicao } from './httpClient' 
  
async function verificarCredenciais(email, senha) { 
  try { 
    return await requisicao('/usuarios/login', { metodo: 'POST', corpo: { email, senha } }) 
  } catch (erro) { 
    if (erro instanceof ErroHttp && erro.status === 401) { 
      return null 
    } 
    throw erro 
  } 
} 
  
async function criar({ nome, email, senha }) { 
  return requisicao('/usuarios', { metodo: 'POST', corpo: { nome, email, senha } }) 
} 
  
async function buscarContaAtual() { 
  return requisicao('/usuarios/me') 
} 
 
async function solicitarRedefinicao(email) { 
  return requisicao('/usuarios/esqueci-senha', { metodo: 'POST', corpo: { email } }) 
} 
   
async function redefinirSenha(token, novaSenha) { 
  return requisicao('/usuarios/redefinir-senha', { metodo: 'POST', corpo: { token, novaSenha }}) 
}

const usuarioService = { 
  verificarCredenciais, 
  criar, 
  buscarContaAtual, 
  solicitarRedefinicao,
  redefinirSenha,
} 
  
export { usuarioService }