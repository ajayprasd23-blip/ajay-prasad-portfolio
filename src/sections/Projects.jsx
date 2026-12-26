


function Projects() {
  const projects = [
    {
      name: 'Student Registration',
      category: 'FRONTEND DEVELOPMENT',
      tech: 'React • Vite • JavaScript',
      description: 'A student registration application with controlled inputs and dynamic student details.',
      github: 'https://github.com/ajayprasd23-blip/student-registration',
      icon: '🎓',
    },
    {
      name: 'Pet Adoption API',
      category: 'BACKEND DEVELOPMENT',
      tech: 'Python • FastAPI • MySQL',
      description: 'A REST API for managing pet adoption using FastAPI and MySQL.',
      github: 'https://github.com/ajayprasd23-blip/-pet-adoption-fastapi',
      icon: '🐾',
    },
    {
      name: 'Task Manager',
      category: 'WEB DEVELOPMENT',
      tech: 'HTML • CSS • JavaScript',
      description: 'A task management application to organize daily activities.',
      github: 'https://github.com/ajayprasd23-blip/task-manager',
      icon: '📋',
    },
    {
      name: 'Pet Shop REST API',
      category: 'BACKEND DEVELOPMENT',
      tech: 'Python • Django REST Framework',
      description: 'A REST API for managing pet shop products and information.',
      github: 'https://github.com/ajayprasd23-blip/petshop_api',
      icon: '⚙️',
    },
    {
      name: 'Bark & Meow Pet Shop',
      category: 'WEB DESIGN',
      tech: 'HTML • CSS',
      description: 'A website project for a pet shop.',
      github: 'https://github.com/ajayprasd23-blip/bark-meow-pet-shop',
      icon: '🏪',
    },
  ]

  return (
    <section id="projects">
      <div className="projects-heading">
        <div>
          <p className="section-label">MY WORK</p>
          <h2>My Projects<span>.</span></h2>
        </div>

        <p className="projects-intro">
          A collection of projects that showcase my skills,
          creativity and passion for development.
        </p>
      </div>

      <div className="projects-list">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-thumbnail">
              <span>{project.icon}</span>
              <p>PROJECT 0{index + 1}</p>
            </div>

            <div className="project-content">
              <p className="project-category">{project.category}</p>
              <h3>{project.name}</h3>
              <p className="project-description">
                {project.description}
              </p>
              <p className="project-tech">{project.tech}</p>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="github-link"
              >
                View GitHub ↗
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects