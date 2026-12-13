import { useState } from 'react'
import SectionHeading from '../SectionHeading/SectionHeading'
import ProjectCard from '../ProjectCard/ProjectCard'
import projects, { projectTabs } from '../../data/projects'
import './RecentWorks.css'

function RecentWorks() {
  const [activeTab, setActiveTab] = useState('All Projects')

  const filteredProjects =
    activeTab === 'All Projects' ? projects : projects.filter((project) => project.category === activeTab)

  return (
    <section className="works">
      <div className="container">
        <SectionHeading label="Featured Projects" title="Our Recent Works" />

        <div className="works-tabs">
          {projectTabs.map((tab) => (
            <button
              key={tab}
              className={tab === activeTab ? 'works-tab active' : 'works-tab'}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="works-grid">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} isFeatured={project.id === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default RecentWorks
