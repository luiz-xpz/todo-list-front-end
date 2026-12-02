// `useState` guarda valores que, ao mudar, redesenham o componente;
// `useEffect` executa código DEPOIS de desenhar (aqui, buscar dados);
// `useCallback` mantém a MESMA função entre renderizações.
import { useCallback, useEffect, useState } from 'react'

/**
 * Base de todo hook de LEITURA — 1º consumidor real é `useTasks` (Fase 5);
 * não existia antes porque nada no projeto até aqui precisava de
 * carregando/erro/recarregar (Landing é estático, Auth é só mutation).
 *
 * `cancelado` protege contra atualizar estado depois que o efeito já não
 * importa mais (componente desmontou, ou uma nova chamada de `buscar` já
 * substituiu esta) — mesmo padrão usado em `AuthContext` (Fase 4).
 */
function useAsync(funcaoAssincrona) {
  // O resultado da busca (ou `null` enquanto não chegou).
  const [dado, setDado] = useState(null)
  // Começa `true`: a primeira coisa que acontece é buscar.
  const [carregando, setCarregando] = useState(true)
  // O erro, se a busca falhar.
  const [erro, setErro] = useState(null)
  // Contador que só serve para forçar uma nova busca (ver `recarregar`).
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    // Sinalizador: vira `true` quando este efeito deixa de valer.
    let cancelado = false
    setCarregando(true)
    setErro(null)

    funcaoAssincrona()
      // Só grava o resultado se ainda for relevante. (`a && b` só executa `b`
      // quando `a` é verdadeiro: aqui, quando NÃO foi cancelado.)
      .then((resultado) => !cancelado && setDado(resultado))
      .catch((e) => !cancelado && setErro(e))
      // `finally` roda com sucesso OU erro: em ambos, terminou de carregar.
      .finally(() => !cancelado && setCarregando(false))

    // Cleanup: roda antes do próximo efeito e ao desmontar o componente.
    return () => {
      cancelado = true
    }
    // O efeito roda de novo quando a função de busca muda (ex.: mudou um
    // filtro) ou quando `tentativa` aumenta (alguém chamou `recarregar`).
  }, [funcaoAssincrona, tentativa])

  // `recarregar` soma 1 em `tentativa`, o que dispara o efeito acima outra vez.
  // `useCallback` mantém a mesma função entre renderizações.
  const recarregar = useCallback(() => setTentativa((atual) => atual + 1), [])

  return { dado, carregando, erro, recarregar }
}

export { useAsync }
