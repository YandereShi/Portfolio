import { projects } from '../Data/Projects.js'
import ProjectGrid from './ProjectGrid.jsx'

export default function Highlight() {
    return (
        <section className="Highlight" aria-labelledby="highlighttitle">
            <h1 id="highlighttitle">Highlight Projects</h1>

            <ProjectGrid projects={projects.slice(0, 3)} />
        </section>
    )
}