import React from 'react'
import ReactDOM from 'react-dom/client'
import '@fontsource/poppins/300.css'
import '@fontsource/poppins/400.css'
import '@fontsource/poppins/400-italic.css'
import '@fontsource/poppins/500.css'
import '@fontsource/poppins/600.css'
import '@fontsource/bebas-neue/400.css'
import '@fontsource/pacifico/400.css'
import '@fontsource/patrick-hand/400.css'
import './styles/fonts.css'
import './styles/tokens.css'
import './styles/global.css'
import App from './app/App'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
