


function Home() {
  return (
    <section id="home" className="home-section">
      <div className="home-content">
        <p className="home-label">WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hi, I'm <span>Ajay Prasad</span>
        </h1>

        <h2>Python Web Developer</h2>

        <p className="home-description">
          I build web applications using Python, Django,
          JavaScript and React. I enjoy learning new technologies
          and creating useful digital experiences.
        </p>

        <div className="home-buttons">
          <a href="#projects" className="primary-btn">
            View My Projects ↗
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>

          <a
            href="/Ajay_Prasad_ATS_Resume.pdf"
            download
            className="secondary-btn"
          >
            Download Resume ↓
          </a>
        </div>
      </div>
    </section>
  )
}

export default Home
