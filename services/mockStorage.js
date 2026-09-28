/**
 * Utilitário compartilhado por trás de todo `entidadeService.js` — é a ÚNICA
 * peça do projeto que toca `localStorage` diretamente. Existe porque a Fase 4
 * (Autenticação) e a Fase 5 (Tasks) precisam da mesma coisa (ler/escrever uma
 * "coleção" persistida, semeada de uma fixture na primeira leitura); menor do
 * que o equivalente do Lythra de propósito — sem `resetMockData()`/
 * `maybeFail()`, que não têm nenhum consumidor real ainda neste projeto.
 *
 * Preparado pra Fase 9 (integração com API Python): quando existir uma API
 * de verdade, só o INTERIOR de cada `entidadeService.js` muda (as funções
 * viram `fetch()` em vez de `readCollection`/`writeCollection`) — a
 * ASSINATURA que hooks/páginas consomem continua igual, então nada fora de
 * `services/` precisa ser tocado.
 */

// Prefixo de todas as chaves gravadas no localStorage por este projeto. Evita
// colisão com outras aplicações que usem o mesmo endereço (ex.: localhost).
const PREFIXO = 'todolist:mock:'

// Monta o nome completo da chave: 'usuarios' vira 'todolist:mock:usuarios'.
function chaveDe(colecao) {
  return `${PREFIXO}${colecao}`
}

/** Lê uma coleção; se ainda não existir (primeiro acesso), semeia com
 * `fixture` e persiste antes de devolver. */
function readCollection(colecao, fixture) {
  const chave = chaveDe(colecao)
  // `getItem` devolve `null` quando a chave nunca foi gravada.
  const bruto = localStorage.getItem(chave)

  // Primeiro acesso: copia os dados de exemplo (`[...fixture]` evita mexer no
  // array original), grava no localStorage e devolve.
  if (bruto === null) {
    const semeada = [...fixture]
    // localStorage só guarda TEXTO, por isso convertemos para JSON.
    localStorage.setItem(chave, JSON.stringify(semeada))
    return semeada
  }

  // Já existe: converte o texto JSON de volta para array/objetos.
  return JSON.parse(bruto)
}

// Grava a coleção inteira (substitui o que havia antes).
function writeCollection(colecao, dados) {
  localStorage.setItem(chaveDe(colecao), JSON.stringify(dados))
}

/** Atraso simulado — o mesmo tanto de "espera de rede" que uma chamada real
 * teria, pra estado de loading não ser instantâneo demais pra ser visto. */
function delay(ms) {
  // Devolve uma Promise que "se resolve" depois de `ms` milissegundos; quem
  // chama usa `await delay(300)` para pausar a função assíncrona.
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// Gera um id praticamente único: prefixo + horário atual + trecho aleatório.
// Ex.: 'task-1699999999999-x7f2a9k'.
function generateId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export { readCollection, writeCollection, delay, generateId }
