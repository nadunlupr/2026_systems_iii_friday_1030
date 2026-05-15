import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppRouter from './AppRouter.jsx'
import StoreProvider from './store/StoreProvider'

createRoot(document.getElementById('root')).render(

    <StoreProvider>
        <AppRouter />
    </StoreProvider>
)
