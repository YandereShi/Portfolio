import pfp from '../assets/pfp.jpg'
import mapIcon from '../Svg/Map.svg'

export default function About() {
  return (
    <section className="About" aria-labelledby="abouttitle">
      <h1 id="abouttitle">About Me</h1>

      <div className="AboutCard">
        <div>
          <h3>Justine Alentajan</h3>
          <p className="AboutRoles">
            Game Developer | Software Developer | Web Developer
          </p>
          <p className="AboutBio">
            I am an aspiring developer with a passion for game development, web development, and software development. My interest in technology and programming has led me to explore different tools and programming languages, including C#, Unity, React, and JavaScript. I enjoy bringing my ideas to life by creating interactive games, functional websites, and useful applications.
          </p>
          <p className="AboutBio">
            Currently, I am focusing on improving my programming skills, learning more about C# and .NET development, and exploring new technologies. I enjoy challenging myself through personal projects that allow me to express my creativity and improve my problem-solving skills. I am always open to new opportunities where I can learn, grow as a developer, and gain real-world experience.
          </p>
        </div>

        <div className="AboutProfile">
          <img
              className="AboutPhoto"
              src={pfp}
              alt="Justine's profile picture"
          />

          <div className="AboutLocation">
              <img src={mapIcon} alt="" />
              <span>Malabon City, Philippines</span>
          </div>
      </div>
      </div>
    </section>
  )
}
