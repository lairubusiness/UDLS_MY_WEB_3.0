import { profile } from '@/data/profile';
import SectionHeader from './SectionHeader';

const bullets = [
  'Work as a full-time Full Stack Developer on project-based web, mobile, and software development projects.',
  'Design and develop responsive full-stack web applications using modern frontend and backend technologies.',
  'Develop mobile applications using React Native and Flutter.',
  'Build backend systems, RESTful APIs, database structures, and authentication features.',
  'Work with MySQL, MongoDB, Firebase Firestore, Supabase, and SQLite.',
  'Deploy solutions using Vercel, Firebase Hosting, AWS, and GCP.',
  'Create clean UI/UX designs for websites, mobile applications, and system dashboards.',
  'Support graphic design tasks including digital artwork, posters, branding materials, and design assets.',
  'Conduct testing, debugging, documentation, and improvements to maintain software quality.'
];

export default function Experience() {
  return (
    <section id="experience" className="section-pad">
      <SectionHeader
        eyebrow="Professional Experience"
        title="Code Craft Solutions — Remote project-based development"
        desc="Full-time full-stack development with part-time UI/UX and graphic design responsibilities."
      />
      <div className="mx-auto max-w-6xl">
        <div className="experience-card">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-5">
              <div className="company-logo-wrap">
                <img src={profile.companyLogo} alt="Code Craft Solutions logo" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-white light:text-slate-950">Code Craft Solutions</h3>
                <a href={profile.companyWebsite} target="_blank" rel="noreferrer" className="text-sm font-semibold text-cyan-200 hover:text-white light:text-blue-700 light:hover:text-blue-900">www.thecodecraftsolutions.com</a>
              </div>
            </div>
            <div className="rounded-3xl border border-cyan-300/20 bg-cyan-400/10 px-5 py-3 text-sm font-bold text-cyan-100 light:bg-blue-50 light:text-blue-800 light:border-blue-200">
              2023 – Present • Work From Home / Remote
            </div>
          </div>
          <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-5 light:bg-slate-50 light:border-slate-200">
            <h4 className="text-lg font-bold text-white light:text-slate-950">Full-Time Full Stack Developer | Part-Time UI/UX & Graphic Designer</h4>
            <ul className="mt-5 grid gap-3 md:grid-cols-2">
              {bullets.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-7 text-slate-300 light:text-slate-600">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300 shadow-glow" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
