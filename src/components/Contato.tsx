import React from 'react'
import { useDispatch } from 'react-redux'
import { Contato, removerContato } from '../store/contatosSlice'
import * as S from './styles'

type Props = {
  contato: Contato
  onEdit: () => void
}

const ContatoCard: React.FC<Props> = ({ contato, onEdit }) => {
  const dispatch = useDispatch()

  return (
    <S.Card>
      <S.Info>
        <S.Nome>{contato.nome}</S.Nome>
        <S.Meta>{contato.email}</S.Meta>
        <S.Meta>{contato.telefone}</S.Meta>
      </S.Info>

      <S.Actions2>
        <S.SmallButton onClick={onEdit}>Editar</S.SmallButton>
        <S.SmallButtonDestructive
          onClick={() => dispatch(removerContato(contato.id))}
        >
          Remover
        </S.SmallButtonDestructive>
      </S.Actions2>
    </S.Card>
  )
}

export default ContatoCard
