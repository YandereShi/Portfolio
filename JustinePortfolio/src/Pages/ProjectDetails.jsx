import { useLayoutEffect } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router'
import { projects } from '../Data/Projects.js'
import pcIcon from '../assets/PC.svg'
import androidIcon from '../assets/Android.svg'
import browserIcon from '../assets/Browser.svg'
import './ProjectDetails.css'

const platformIcons = {
    PC: { src: pcIcon, label: 'PC' },
    Mobile: { src: androidIcon, label: 'Mobile (Android)' },
    Browser: { src: browserIcon, label: 'Web Browser' }
}

export default function ProjectDetails() {
    const { slug } = useParams()
    const navigate = useNavigate()
    const location = useLocation()

    const project = projects.find(
        (project) => project.slug === slug
    )

    useLayoutEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' })
    }, [slug])

    function goBack() {
        if (location.state?.fromGrid) {
            navigate(-1)
        } else {
            navigate('/labs', { replace: true })
        }
    }

    if (!project) {
        return (
            <main className="ProjectDetails">
                <div className="ProjectContent">
                    <h1>Project not found</h1>

                    <button className="InfoButton" onClick={goBack}>
                        Go Back
                    </button>
                </div>
            </main>
        )
    }

    return (
        <main className="ProjectDetails">

            <div
                className="ProjectBanner"
                style={{
                    backgroundImage:
                        `url("${project.background || project.image}")`
                }}
            />

            <div className="ProjectContent">

                <button
                    className="BackButton"
                    onClick={goBack}
                >
                    ← Go Back
                </button>

                <h1>{project.title}</h1>

                <p className="ProjectDate">
                    {project.date}
                </p>

                <div className="ProjectTags">
                    {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                    ))}
                </div>

                <div className="ProjectSpecs">

                    <div>
                        <h2>Tech Stack</h2>

                        <div className="StackIcons">
                            {project.stack?.map((tech) => (
                                <img
                                    key={tech.name}
                                    src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${tech.icon}`}
                                    alt={tech.name}
                                    title={tech.name}
                                />
                            ))}
                        </div>
                    </div>

                    <div>
                        <h2>Platforms</h2>

                        <div className="StackIcons PlatformIcons">
                            {project.platforms?.map((platform) => {
                                const icon = platformIcons[platform]
                                return icon ? (
                                    <img
                                        key={platform}
                                        data-platform={platform}
                                        src={icon.src}
                                        alt={icon.label}
                                        title={icon.label}
                                    />
                                ) : <span key={platform}>{platform}</span>
                            })}
                        </div>
                    </div>

                </div>

                <section className="ProjectDescription">
                    <h2>Project Overview</h2>
                    <p>{project.summary}</p>
                </section>

            </div>

        </main>
    )
}
