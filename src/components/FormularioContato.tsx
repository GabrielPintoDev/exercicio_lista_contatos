import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { adicionarContato } from '../store/contatosSlice'
import * as S from './styles'

const FormularioContato: React.FC = () => {
  const dispatch = useDispatch()
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!nome.trim() || !email.trim() || !telefone.trim()) return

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
      <S.Actions>
        <S.Button type="submit">Adicionar contato</S.Button>
      </S.Actions>
    </S.Form>
  )
}

export default FormularioContato
