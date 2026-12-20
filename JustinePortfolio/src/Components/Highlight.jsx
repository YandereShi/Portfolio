import placeholder from '../assets/placeholder.jpg'
import InteraScie from '../assets/InteraScie.png'
import Rush from '../assets/Rush.png'

const projects = [
    {
        title: 'InteraScie',
        image: InteraScie,
        date: 'June -October 2026',
        tags: ['Game', 'Website']
    },
    {
        title: 'Rush',
        image: Rush,
        date: 'November 30, 2026 - December 10, 2026',
        tags: ['Game']
    },
    {
        title: 'Coming Soon',
        image: placeholder,
        date: 'In Development',
        tags: ['Project']
    }
]

export default function Highlight() {
    return (
        <section className="Highlight" aria-labelledby="highlighttitle">
            <h1 id="highlighttitle">Highlight Projects</h1>

            <ul className="HighlightGrid">
                {projects.map((project) => (
                    <li 
                        className="HighlightCard" 
                        key={project.title}
                        tabIndex={0}>

                        <img src={project.image} alt="" />

                        <div className="ProjectOverlay">
                            <p>{project.date}</p>

                            <div className="ProjectTags">
                                {project.tags.map((tag) => (
                                    <span key={tag}>{tag}</span>
                                ))}
                            </div>
                            <h2>{project.title}</h2>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    )
}