import styled from 'styled-components'

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
`

export const InputRow = styled.div`
  display: flex;
  gap: 8px;
`

export const Input = styled.input`
  flex: 1;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #e6eef8;
  background: #fbfdff;
`

export const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
`

export const Button = styled.button`
  padding: 10px 14px;
  border-radius: 8px;
  border: none;
  background: #0b69ff;
  color: white;
  cursor: pointer;
`

/* Lista / Card */
export const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
`

export const Empty = styled.p`
  color: #6b7b8a;
  text-align: center;
`

export const Card = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid #eef6ff;
  background: linear-gradient(180deg, #ffffff 0%, #fbfcff 100%);
`

export const Info = styled.div`
  display: flex;
  flex-direction: column;
`

export const Nome = styled.div`
  font-weight: 600;
`

export const Meta = styled.div`
  font-size: 13px;
  color: #4b6270;
`

export const Actions2 = styled.div`
  display: flex;
  gap: 8px;
`

export const SmallButton = styled.button`
  padding: 6px 10px;
  border-radius: 8px;
  border: none;
  background: #e7f0ff;
  cursor: pointer;
`

export const SmallButtonDestructive = styled(SmallButton)`
  background: #ffecec;
  color: #a02020;
`

/* Modal */
export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(2, 6, 23, 0.45);
  z-index: 9999;
`

export const ModalContent = styled.div`
  width: 520px;
  max-width: calc(100% - 32px);
  background: white;
  border-radius: 12px;
  padding: 18px;
  box-shadow: 0 12px 30px rgba(2, 6, 23, 0.25);
`

export const ModalTitle = styled.h3`
  margin: 0 0 12px 0;
`

export const ModalActions = styled.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;
  margin-top: 12px;
`

export const Error = styled.p`
  color: #d22;
  font-size: 13px;
  margin: 4px 0 0 0;
`
