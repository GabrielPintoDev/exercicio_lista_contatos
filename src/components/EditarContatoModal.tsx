import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../store'
import { editarContato, Contato } from '../store/contatosSlice'
import * as S from './styles'

const validarEmail = (email: string) => /\S+@\S+\.\S+/.test(email)
const validarTelefone = (telefone: string) =>
  /^(\+?\d{2,3}\s?)?\d{8,15}$/.test(telefone.replace(/[^\d+]/g, ''))

type Props = {
  id: number
  onClose: () => void
}

const EditarContatoModal: React.FC<Props> = ({ id, onClose }) => {
  const contato = useSelector((s: RootState) =>
    s.contatos.itens.find((c) => c.id === id)
  )
  const dispatch = useDispatch()
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')
  const [erro, setErro] = useState('')

  useEffect(() => {
    if (contato) {
      setNome(contato.nome)
      setEmail(contato.email)
      setTelefone(contato.telefone)
    }
  }, [contato])

  if (!contato) return null

  const handleSave = (e: React.FormEvent) => {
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

    const updated: Contato = {
      id: contato.id,
      nome: nome.trim(),
      email: email.trim(),
      telefone: telefone.trim()
    }
    dispatch(editarContato(updated))
    onClose()
  }

  return (
    <S.ModalOverlay onClick={onClose}>
      <S.ModalContent onClick={(e) => e.stopPropagation()}>
        <S.ModalTitle>Editar contato</S.ModalTitle>
        <S.Form onSubmit={handleSave}>
          <S.Input
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Nome completo"
          />
          <S.Input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="E-mail"
          />
          <S.Input
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            placeholder="Telefone"
          />
          {erro && <S.Error>{erro}</S.Error>}

          <S.ModalActions>
            <S.Button type="button" onClick={onClose}>
              Cancelar
            </S.Button>
            <S.Button type="submit">Salvar</S.Button>
          </S.ModalActions>
        </S.Form>
      </S.ModalContent>
    </S.ModalOverlay>
  )
}

export default EditarContatoModal
