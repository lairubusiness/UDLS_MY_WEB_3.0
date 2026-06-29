import SectionHeader from './SectionHeader';
import { services, softSkills } from '@/data/profile';

export default function About() {
  return (
    <section id="about" className="section-pad">
      <SectionHeader
        eyebrow="About Me"
        title="Developer mindset with design creativity"
        desc="I combine software engineering, UI/UX thinking, graphic design, testing, and deployment to build complete digital solutions."
      />
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="glass-card p-7 sm:p-9">
          <h3 className="mb-4 text-2xl font-bold text-white light:text-slate-950">Professional Summary</h3>
          <p className="leading-8 text-slate-300 light:text-slate-600">
            Full Stack Developer with a First Class BSc (Hons) in Software Engineering from Kingston University (UK), hands-on experience in web, mobile, and desktop application development, and practical project-based work through Code Craft Solutions.
          </p>
          <p className="mt-4 leading-8 text-slate-300 light:text-slate-600">
            I work from home as a full-time Full Stack Developer and also support part-time UI/UX and graphic design tasks. I focus on responsive interfaces, backend systems, databases, secure authentication, cloud deployment, testing, debugging, and documentation.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {softSkills.map((skill) => <span className="chip" key={skill}>{skill}</span>)}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {services.map((service, index) => (
            <div className="tilt-card" key={service.title} style={{ animationDelay: `${index * 90}ms` }}>
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-700 text-lg font-black text-white shadow-glow">0{index + 1}</div>
              <h3 className="text-xl font-bold text-white light:text-slate-950">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300 light:text-slate-600">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
