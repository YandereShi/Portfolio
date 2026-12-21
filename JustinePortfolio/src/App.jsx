import Cover from './Components/Cover.jsx'
import About from './Components/About.jsx'
import Highlight from './Components/Highlight.jsx'
import Info from './Components/Info.jsx'
import './App.css'
import Navbar from './Components/Navbar.jsx'

export default function App() {
  return (

    <>
    <Navbar />
    <main>
      <Cover />
      <About />
      <Highlight />
      <Info />
    </main>
    </>
    
  )
}
