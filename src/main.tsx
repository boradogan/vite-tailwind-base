import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import TanstackRouterProvider from './contexts/TanstackRouterProvider.tsx'
import TanstackQueryProvider from './contexts/TanstackQueryProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TanstackQueryProvider>
      <TanstackRouterProvider/>
    </TanstackQueryProvider>
  </StrictMode>,
)
