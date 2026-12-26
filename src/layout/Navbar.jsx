




function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="navbar-logo">
        AJAY PRASAD<span>.</span>
      </h2>

      <ul className="navbar-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>

        <li>
          <a
            href="https://www.linkedin.com/in/ajay-prasad-s/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
