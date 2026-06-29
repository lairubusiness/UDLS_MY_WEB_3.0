import { projects } from '@/data/profile';
import SectionHeader from './SectionHeader';

export default function Projects() {
  return (
    <section id="projects" className="section-pad">
      <SectionHeader
        eyebrow="Project Experience"
        title="Selected projects and UI/UX work"
        desc="A portfolio of business websites, mobile apps, desktop systems, management systems, and design projects."
      />
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => (
          <article key={project.title} className={`project-card ${project.featured ? 'project-featured md:col-span-2 xl:col-span-2' : ''}`}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="project-type">{project.type}</span>
                <h3 className="mt-3 text-xl font-black text-white light:text-slate-950">{project.title}</h3>
              </div>
              <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-300 light:text-slate-600">{project.desc}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((tech) => <span className="chip" key={tech}>{tech}</span>)}
            </div>
            <a href={project.link} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-cyan-200 hover:text-white light:text-blue-700 light:hover:text-blue-950">
              View Project <span>↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
