import { createGlobalStyle } from 'styled-components'

const GlobalStyle = createGlobalStyle`
* { box-sizing: border-box; }
body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; background: #f3f6fb; color: #102a43; }
input, button { font-family: inherit; }
`

export default GlobalStyle
