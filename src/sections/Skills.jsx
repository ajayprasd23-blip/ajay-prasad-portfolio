
function Skills() {
  const skills = [
    'Python',
    'Django',
    'JavaScript',
    'React',
    'HTML',
    'CSS',
    'MySQL',
    'Git & GitHub',
  ]

  return (
    <section id="skills" className="skills-section">
      <div className="skills-heading">
        <p className="skills-label">WHAT I WORK WITH</p>
        <h2>My <span>Skills</span></h2>
        <p className="skills-description">
          Technologies and tools I use to build web applications.
        </p>
      </div>

      <div className="skills-list">
        {skills.map((skill) => (
          <div className="skill-card" key={skill}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
