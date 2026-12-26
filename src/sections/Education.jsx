function Education() {
  return (
    <section id="education" className="education-section">

      <div className="education-heading">
        <p>MY BACKGROUND</p>
        <h2>Education & <span>Experience</span></h2>
      </div>

      <div className="education-container">

        <div className="education-card">
          <h3>Education</h3>

          <div className="timeline-item">
            <h4>Bachelor of Computer Applications (BCA)</h4>
            <p>Glocal University</p>
            <span>2020 – 2023</span>
          </div>

          <div className="timeline-item">
            <h4>Python Full Stack Development</h4>
            <p>Haris & Co Academy</p>
            <span>Professional Training</span>
          </div>
        </div>

        <div className="education-card">
          <h3>Experience</h3>

          <div className="timeline-item">
            <h4>Store Manager</h4>
            <p>Petsee Pet Hospital</p>
            <span>April 2025 – June 2026</span>
          </div>

          <div className="timeline-item">
            <h4>Retail & Business Operations</h4>
            <p>Business Operations and Management</p>
            <span>Previous Experience</span>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Education