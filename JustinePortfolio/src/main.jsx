import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'

import './index.css'
import App from './App.jsx'
import Labs from './Pages/Labs.jsx'
import Navbar from './Components/Navbar.jsx'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/" element={<App />} />
                <Route path="/labs" element={<Labs />} />
            </Routes>
        </BrowserRouter>
    </StrictMode>,
)
