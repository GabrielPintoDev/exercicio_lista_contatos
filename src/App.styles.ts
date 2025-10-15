import styled from 'styled-components'

export const Container = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(180deg, #f7f7fb 0%, #ffffff 100%);
  padding: 40px 16px;
`

export const Card = styled.div`
  width: 720px;
  max-width: calc(100% - 32px);
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(12, 20, 40, 0.06);
  padding: 24px;
`

export const Title = styled.h1`
  margin: 0 0 16px 0;
  font-size: 20px;
  color: #0b2545;
`
