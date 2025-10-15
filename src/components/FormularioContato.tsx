import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { adicionarContato } from '../store/contatosSlice'
import * as S from './styles'

const validarEmail = (email: string) => /\S+@\S+\.\S+/.test(email)
const validarTelefone = (telefone: string) =>
  /^(\+?\d{2,3}\s?)?\d{8,15}$/.test(telefone.replace(/[^\d+]/g, ''))

const FormularioContato: React.FC = () => {
  const dispatch = useDispatch()
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')
  const [erro, setErro] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setErro('')

    if (!nome.trim() || !email.trim() || !telefone.trim()) {
      setErro('Preencha todos os campos.')
      return
    }

    if (!validarEmail(email)) {
      setErro('E-mail inválido.')
      return
    }

    if (!validarTelefone(telefone)) {
      setErro('Telefone inválido. Use apenas números, com DDD opcional.')
      return
    }

    dispatch(
      adicionarContato({
        nome: nome.trim(),
        email: email.trim(),
        telefone: telefone.trim()
      })
    )
    setNome('')
    setEmail('')
    setTelefone('')
  }

  return (
    <S.Form onSubmit={handleSubmit}>
      <S.InputRow>
        <S.Input
          placeholder="Nome completo"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
      </S.InputRow>
      <S.InputRow>
        <S.Input
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <S.Input
          placeholder="Telefone"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
        />
      </S.InputRow>
      {erro && <S.Error>{erro}</S.Error>}
      <S.Actions>
        <S.Button type="submit">Adicionar contato</S.Button>
      </S.Actions>
    </S.Form>
  )
}

export default FormularioContato
