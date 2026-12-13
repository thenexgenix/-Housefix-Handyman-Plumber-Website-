import './ProjectCard.css'

function ProjectCard({ project, isFeatured = false }) {
  return (
    <div className={isFeatured ? 'project-card featured' : 'project-card'}>
      <img src={project.image} alt={project.title} />
      <div className="project-overlay">
        <h3>{project.title}</h3>
        <p>Plumbing</p>
      </div>
    </div>
  )
}

export default ProjectCard
