import { useEffect } from 'react'
import { Link, useLocation } from 'react-router'

export default function Navbar() {
    const location = useLocation()

    useEffect(() => {
        if (location.hash) {
            const id = location.hash.slice(1)
            const section = document.getElementById(id)

            section?.scrollIntoView()
        } else {
            window.scrollTo({
                top: 0,
                behavior: 'instant'
            })
        }
    }, [location])

    return (
        <nav className="Navbar">
            <Link to="/" className="NavLogo">
                Portfolio
            </Link>

            <div className="NavLinks">
                <Link to="/#abouttitle">About</Link>
                <Link to="/#highlighttitle">Highlight</Link>
                <Link to="/#infotitle">Infos</Link>
                <Link to="/labs">Labs</Link>
            </div>
        </nav>
    )
}