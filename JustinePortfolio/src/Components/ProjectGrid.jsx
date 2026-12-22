import { Link } from 'react-router'

export default function ProjectGrid({ projects }) {
    return (
        <ul className="HighlightGrid">
            {projects.map((project) => (
                <li
                    className="HighlightCard"
                    key={project.slug}
                >
                    <Link
                        className="ProjectLink"
                        to={`/projects/${project.slug}`}
                        state={{ fromGrid: true }}
                        aria-label={`View ${project.title}`}
                    >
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
                    </Link>
                </li>
            ))}
        </ul>
    )
}