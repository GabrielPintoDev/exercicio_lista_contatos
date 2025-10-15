import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '../store'
import ContatoCard from './Contato'
import EditarContatoModal from './EditarContatoModal'
import * as S from './styles'

const ListaDeContatos: React.FC = () => {
  const contatos = useSelector((s: RootState) => s.contatos.itens)
  const [editarId, setEditarId] = useState<number | null>(null)

  return (
    <div>
      <S.List>
        {contatos.length === 0 && <S.Empty>Nenhum contato cadastrado</S.Empty>}
        {contatos.map((c) => (
          <ContatoCard
            key={c.id}
            contato={c}
            onEdit={() => setEditarId(c.id)}
          />
        ))}
      </S.List>

      {editarId !== null && (
        <EditarContatoModal id={editarId} onClose={() => setEditarId(null)} />
      )}
    </div>
  )
}

export default ListaDeContatos
