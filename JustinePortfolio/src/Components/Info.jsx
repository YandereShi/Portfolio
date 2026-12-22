import gmail from '../Svg/Gmail.svg'
import discord from '../Svg/Discord.svg'
import { Link } from 'react-router'

const icons = [
    'javascript/javascript-original.svg',
    'csharp/csharp-original.svg',
    'unity/unity-original.svg',
    'react/react-original.svg',
    'git/git-plain.svg'
]

export default function Info(){

    
    return (
        <section className="Info" aria-labelledby="infotitle">
            <h1 id="infotitle">More Infos</h1>
            
            <div className="InfoGrid">
                <div className="InfoCard InfoProjects">
                    <h2>Check out all my projects in one spot</h2>
                    <div className="LabsOrbit">
                        <Link to="/labs" className="InfoButton">Labs</Link>

                        {icons.map((icon, index) => (
                            <img
                            key={icon}
                            src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}`}
                            alt=""
                            className="OrbitIcon"
                            style={{ animationDelay: `-${index * 4}s` }}
                            />
                        ))}
                    </div>
                </div>

                <div className="InfoCard InfoContact">
                    <h2>Connect with me</h2>

                    <div className="ContactButtons">
                        <div className="ContactRow">
                            <a className="InfoButton"
                                href="https://github.com/YandereShi"
                                target="_blank"
                                rel="noopener noreferrer">
                                <img
                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg"
                                    alt="GitHub"
                                />
                            </a>
                            <span>YandereShi</span>
                        </div>

                        <div className="ContactRow">
                            <a className="InfoButton"
                                href="https://mail.google.com/mail/?view=cm&fs=1&to=justine.alentajan05@gmail.com"
                                target="_blank"
                                rel="noopener noreferrer">
                                <img src={gmail} alt="Gmail" />
                            </a>
                            <span>justine.alentajan05@gmail.com</span>
                        </div>

                        <div className="ContactRow">
                            <a className="InfoButton"
                                href="https://discord.com/users/1180059777561264129"
                                target="_blank"
                                rel="noopener noreferrer">
                                <img src={discord} alt="Discord" />
                            </a>
                            <span>yanderesh1</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
