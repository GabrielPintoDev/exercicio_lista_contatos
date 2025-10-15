import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export type Contato = {
  id: number
  nome: string
  email: string
  telefone: string
}

type ContatosState = {
  itens: Contato[]
}

const initialState: ContatosState = {
  itens: [
    // exemplo inicial (opcional)
    {
      id: 1,
      nome: 'João Silva',
      email: 'joao@example.com',
      telefone: '+55 11 99999-0001'
    },
    {
      id: 2,
      nome: 'Maria Souza',
      email: 'maria@example.com',
      telefone: '+55 21 98888-0002'
    }
  ]
}

const contatosSlice = createSlice({
  name: 'contatos',
  initialState,
  reducers: {
    adicionarContato: (state, action: PayloadAction<Omit<Contato, 'id'>>) => {
      const novo: Contato = { id: Date.now(), ...action.payload }
      state.itens.push(novo)
    },
    removerContato: (state, action: PayloadAction<number>) => {
      state.itens = state.itens.filter((c) => c.id !== action.payload)
    },
    editarContato: (state, action: PayloadAction<Contato>) => {
      const idx = state.itens.findIndex((c) => c.id === action.payload.id)
      if (idx >= 0) state.itens[idx] = action.payload
    }
  }
})

export const { adicionarContato, removerContato, editarContato } =
  contatosSlice.actions
export default contatosSlice.reducer
