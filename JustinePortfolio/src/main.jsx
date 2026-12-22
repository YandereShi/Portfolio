import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Outlet } from 'react-router'

import './index.css'
import App from './App.jsx'
import Labs from './Pages/Labs.jsx'
import Navbar from './Components/Navbar.jsx'
import ProjectDetails from './Pages/ProjectDetails.jsx'

function NavbarLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  )
}

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <Routes>
                <Route element={<NavbarLayout />}>
                    <Route path="/" element={<App />} />
                    <Route path="/labs" element={<Labs />} />
                </Route>

                <Route
                    path="/projects/:slug"
                    element={<ProjectDetails />}
                />
            </Routes>
        </BrowserRouter>
    </StrictMode>,
)
