import { useState } from 'react' 
import { useForm } from 'react-hook-form' 
import { zodResolver } from '@hookform/resolvers/zod' 
import { Link, useSearchParams } from 'react-router-dom' 
import { z } from 'zod' 
  
import { Button } from './Button' 
import { Card } from './Card' 
import { Input } from './Input' 
import { usuarioService } from '../services/usuarioService' 
import styles from '../styles/components/RecuperarSenhaForm.module.css'

const esquema = z 
  .object({ 
    novaSenha: z.string().min(6, 'A senha precisa ter pelo menos 6 caracteres.'), 
    confirmarSenha: z.string().min(1, 'Confirme a nova senha.'), 
  }) 
  .refine((dados) => dados.novaSenha === dados.confirmarSenha, { 
    message: 'As senhas não conferem.', 
    path: ['confirmarSenha'], 
  }) 
  
function RedefinirSenhaForm() { 
  const [parametros] = useSearchParams() 
  const token = parametros.get('token') 
  const [mensagem, setMensagem] = useState(null) 
  const [erroGeral, setErroGeral] = useState(null) 
  
  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitting }, 
  } = useForm({ resolver: zodResolver(esquema) }) 
  
  async function aoSubmeter({ novaSenha }) { 
    setErroGeral(null) 
    try { 
      const resposta = await usuarioService.redefinirSenha(token, novaSenha) 
      setMensagem(resposta.mensagem) 
    } catch (erro) { 
      setErroGeral(erro.message) 
    } 
  } 
  
  if (!token) { 
    return ( 
      <Card className={styles.card}> 
        <h1 className={styles.titulo}>Link incompleto</h1> 
        <p className={styles.mensagem}>Abra o link exatamente como chegou no e-mail, ou peça um novo.</p> 
        <Link to="/recuperar-senha" className={styles.link}> 
          Pedir um novo link 
        </Link> 
      </Card> 
    ) 
  } 
  
  if (mensagem) { 
    return ( 
      <Card className={styles.card}> 
        <h1 className={styles.titulo}>Senha alterada</h1> 
        <p className={styles.mensagem}>{mensagem}</p> 
        <Link to="/login" className={styles.link}> 
          Ir para o login 
        </Link> 
      </Card> 
    ) 
  } 
  
  return ( 
    <Card className={styles.card}> 
      <h1 className={styles.titulo}>Criar nova senha</h1> 
      <p className={styles.mensagem}>Escolha uma senha com pelo menos 6 caracteres.</p> 
      <form onSubmit={handleSubmit(aoSubmeter)} className={styles.formulario} noValidate> 
        <Input 
          label="Nova senha" 
          id="novaSenha" 
          type="password" 
          placeholder="••••••••" 
          autoComplete="new-password" 
          error={errors.novaSenha?.message} 
          {...register('novaSenha')} 
        /> 
        <Input 
          label="Confirmar nova senha" 
          id="confirmarSenha" 
          type="password" 
          placeholder="••••••••"
          autoComplete="new-password" 
          error={errors.confirmarSenha?.message} 
          {...register('confirmarSenha')} 
        /> 
        {erroGeral ? ( 
          <p role="alert" className={styles.erroGeral}> 
            {erroGeral} 
          </p> 
        ) : null} 
        <Button type="submit" variant="primary" disabled={isSubmitting}> 
          {isSubmitting ? 'Salvando...' : 'Salvar nova senha'} 
        </Button> 
      </form> 
      <p className={styles.rodape}> 
        <Link to="/recuperar-senha">Pedir um novo link</Link> 
      </p> 
    </Card> 
  ) 
} 
  
export { RedefinirSenhaForm } 