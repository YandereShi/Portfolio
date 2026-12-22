import { useState } from 'react'
import { projects } from '../Data/Projects.js'
import ProjectGrid from '../Components/ProjectGrid.jsx'
import './Labs.css'

const categories = ['All', 'Games', 'Website']

export default function Labs() {
    const [activeCategory, setActiveCategory] = useState('All')

    const filteredProjects = projects.filter((project) => {
        if (activeCategory === 'All') return true

        const tag = activeCategory === 'Games'
            ? 'Game'
            : activeCategory

        return project.tags.includes(tag)
    })

    return (
        <main className="Labs">
            <section className="Cover LabCover" aria-labelledby="labcovertitle">
                <div className="CoverContent">
                    <h1 id="labcovertitle">
                        <span>My Labs</span>
                    </h1>
                    <p>Check all my projects!</p>
                </div>
            </section>

            <section className="LabProjects" aria-label="Projects">
                <div className="ProjectFilters">
                    {categories.map((category) => (
                        <button
                            key={category}
                            type="button"
                            className="FilterButton"
                            aria-pressed={activeCategory === category}
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <ProjectGrid projects={filteredProjects} />
            </section>
        </main>
    )
}