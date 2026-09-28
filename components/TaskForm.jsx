// `useId` gera ids únicos; `useState` guarda a mensagem de erro geral.
import { useId, useState } from 'react'
// React Hook Form: gerencia os campos do formulário sem um `useState` por campo.
import { useForm } from 'react-hook-form'
// Ponte entre React Hook Form e Zod (a biblioteca de validação).
import { zodResolver } from '@hookform/resolvers/zod'
// Zod: descreve o formato válido dos dados (o esquema).
import { z } from 'zod'

// Hooks de escrita: chamam o `taskService` e devolvem estado de "enviando".
import { useAtualizarTask } from '../hooks/useAtualizarTask'
import { useCriarTask } from '../hooks/useCriarTask'
import { Button } from './Button'
import { Input } from './Input'
import { Select } from './Select'
// Estilos exclusivos do formulário de tarefa (CSS Module).
import styles from '../styles/components/TaskForm.module.css'

// Esquema de validação da tarefa:
// - `titulo`: texto com pelo menos 1 caractere (senão mostra a mensagem);
// - `prioridade`: só pode ser um destes 4 valores;
// - `prazo`: texto de data, opcional.
const esquema = z.object({
  titulo: z.string().min(1, 'Informe o título da tarefa.'),
  prioridade: z.enum(['baixa', 'media', 'alta', 'urgente']),
  prazo: z.string().optional(),
})

/**
 * Um formulário só, dois modos — `tarefaEmEdicao` presente = editar (`TaskCard`
 * abre isto dentro de um `Modal`); ausente = criar (fica inline no topo de
 * `TasksPage`, mesmo lugar onde a versão anterior do app já vivia). Evita
 * ter `TaskForm` E `EditTaskForm` quase idênticos — a única diferença real
 * entre criar e editar é qual mutation dispara no fim.
 * @param {{ tarefaEmEdicao?: object, aoSalvar: () => void, aoCancelar?: () => void }} props
 */
function TaskForm({ tarefaEmEdicao, aoSalvar, aoCancelar }) {
  // Erro geral do envio (ex.: falha ao salvar), diferente dos erros por campo.
  const [erroGeral, setErroGeral] = useState(null)
  // `!!` converte "existe uma tarefa?" em true/false: true = modo edição.
  const editando = !!tarefaEmEdicao
  // `useId()` — o mesmo `TaskForm` pode existir DUAS vezes na página ao
  // mesmo tempo (o inline de criar + este reaberto dentro do Modal pra
  // editar); ids fixos ("titulo", "prioridade"...) colidiriam, invalidando
  // o HTML e quebrando a associação label↔campo assim que o modal abrisse.
  const idBase = useId()

  const {
    // `register` liga um campo ao formulário (devolve name/onChange/ref).
    register,
    // `handleSubmit` valida antes de chamar a nossa função de envio.
    handleSubmit,
    // `reset` limpa o formulário (usado depois de criar uma tarefa).
    reset,
    // `errors`: erros de validação por campo; `isSubmitting`: enviando agora?
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(esquema),
    // Valores iniciais: os da tarefa (modo edição) ou padrões (modo criar).
    // `?.` e `??` evitam erro quando não há tarefa em edição.
    defaultValues: {
      titulo: tarefaEmEdicao?.titulo ?? '',
      prioridade: tarefaEmEdicao?.prioridade ?? 'media',
      prazo: tarefaEmEdicao?.prazo ?? '',
    },
  })

  // As duas operações possíveis; só uma será usada, conforme o modo.
  const { criar } = useCriarTask()
  const { atualizar } = useAtualizarTask()

  // Só é chamada se a validação passar; recebe os dados já validados.
  async function aoSubmeter(dados) {
    setErroGeral(null)
    // Campo de data vazio (`''`) significa "sem prazo" — vira `null`, não
    // uma string vazia salva sem sentido.
    const payload = { ...dados, prazo: dados.prazo || null }

    try {
      if (editando) {
        await atualizar(tarefaEmEdicao.id, payload)
      } else {
        await criar(payload)
        // Limpa os campos para já digitar a próxima tarefa.
        reset()
      }
      // Avisa quem usou o formulário (ex.: recarregar a lista, fechar o modal).
      aoSalvar()
    } catch (erro) {
      setErroGeral(erro.message)
    }
  }

  return (
    // `handleSubmit(aoSubmeter)`: valida com o esquema e só então chama
    // `aoSubmeter`. `noValidate` deixa a validação a cargo do Zod.
    <form onSubmit={handleSubmit(aoSubmeter)} className={styles.formulario} noValidate>
      <Input
        label="Título"
        // Id único (base + sufixo) liga o rótulo ao campo sem colisão.
        id={`${idBase}-titulo`}
        placeholder="O que você precisa fazer?"
        // Mensagem de erro do Zod para este campo (ou `undefined` se válido).
        error={errors.titulo?.message}
        // Espalha name/onChange/onBlur/ref do React Hook Form no Input.
        {...register('titulo')}
      />
      <div className={styles.linha}>
        <Select label="Prioridade" id={`${idBase}-prioridade`} {...register('prioridade')}>
          <option value="baixa">Baixa</option>
          <option value="media">Média</option>
          <option value="alta">Alta</option>
          <option value="urgente">Urgente</option>
        </Select>
        <Input
          label="Prazo (opcional)"
          id={`${idBase}-prazo`}
          type="date"
          {...register('prazo')}
        />
      </div>
      {/* Erro geral do envio, se houver. */}
      {erroGeral ? (
        <p role="alert" className={styles.erroGeral}>
          {erroGeral}
        </p>
      ) : null}
      <div className={styles.acoes}>
        {/* "Cancelar" só existe quando quem usa o formulário passou `aoCancelar`
         * (é o caso do modal de edição, não do "criar" inline). */}
        {aoCancelar ? (
          <Button type="button" variant="ghost" onClick={aoCancelar}>
            Cancelar
          </Button>
        ) : null}
        {/* O texto do botão muda conforme o momento: enviando / editar / criar. */}
        <Button type="submit" variant="primary" disabled={isSubmitting}>
          {isSubmitting ? 'Salvando...' : editando ? 'Salvar alterações' : '+ Adicionar tarefa'}
        </Button>
      </div>
    </form>
  )
}

export { TaskForm }
