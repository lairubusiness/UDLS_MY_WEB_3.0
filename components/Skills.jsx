import { skills } from '@/data/profile';
import SectionHeader from './SectionHeader';

const skillLabels = {
  languages: 'Programming Languages',
  frontend: 'Frontend Technologies',
  backend: 'Backend Technologies',
  databases: 'Databases',
  cloud: 'Cloud & Deployment',
  design: 'Design Skills'
};

export default function Skills() {
  return (
    <section id="skills" className="section-pad">
      <SectionHeader
        eyebrow="Technical Skills"
        title="Modern technologies for complete product development"
        desc="A practical full-stack skill set covering frontend, backend, databases, cloud deployment, testing, and design."
      />
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-3">
        {Object.entries(skills).map(([key, list], index) => (
          <div key={key} className="glass-card skill-panel">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-xl font-bold text-white light:text-slate-950">{skillLabels[key]}</h3>
              <span className="rounded-full border border-cyan-300/20 px-3 py-1 text-xs font-bold text-cyan-200 light:text-blue-700 light:border-blue-200">{String(index + 1).padStart(2, '0')}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {list.map((item) => <span className="skill-pill" key={item}>{item}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
