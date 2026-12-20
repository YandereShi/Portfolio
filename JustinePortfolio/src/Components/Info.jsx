import gmail from '../Svg/Gmail.svg'
import discord from '../Svg/Discord.svg'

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
                        <button className="InfoButton">Labs</button>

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
                        <a className="InfoButton" href="https://github.com/YOUR_USERNAME">
                            <img
                                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg"
                                alt=""
                            />
                            GitHub
                        </a>

                        <a className="InfoButton" href="mailto:YOUR_EMAIL@gmail.com">
                            <img src={gmail} alt="" />
                            Gmail
                        </a>

                        <a className="InfoButton" href="https://discord.com/users/YOUR_USER_ID">
                            <img src={discord} alt="" />
                            Discord
                        </a>
                    </div>
                </div>
                
            </div>
        </section>
    );
}
