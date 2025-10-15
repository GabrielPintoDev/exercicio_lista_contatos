import React from 'react'
import FormularioContato from './components/FormularioContato'
import ListaDeContatos from './components/ListaDeContatos'
import * as S from './App.styles'

function App() {
  return (
    <S.Container>
      <S.Card>
        <S.Title>Agenda de Contatos</S.Title>
        <FormularioContato />
        <ListaDeContatos />
      </S.Card>
    </S.Container>
  )
}

export default App
