import { profile } from '@/data/profile';
import SectionHeader from './SectionHeader';

export default function Contact() {
  return (
    <section id="contact" className="section-pad pb-28">
      <SectionHeader
        eyebrow="Contact"
        title="Let’s build something modern together"
        desc="Contact me for web development, mobile app development, UI/UX design, graphic design, deployment, and full-stack project support."
      />
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[.9fr_1.1fr]">
        <div className="glass-card p-7 sm:p-9">
          <h3 className="text-2xl font-black text-white light:text-slate-950">Contact Details</h3>
          <div className="mt-6 space-y-4 text-sm text-slate-300 light:text-slate-600">
            <p><strong className="text-white light:text-slate-950">Address:</strong> {profile.address}</p>
            <p><strong className="text-white light:text-slate-950">Phone:</strong> {profile.phone}</p>
            <p><strong className="text-white light:text-slate-950">Email:</strong> {profile.email}</p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="primary-btn" href={`mailto:${profile.email}`}>Send Email</a>
            <a className="secondary-btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="secondary-btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>

        <div className="contact-panel">
          <div className="relative z-10">
            <p className="text-sm font-black uppercase tracking-[.3em] text-cyan-200 light:text-blue-700">Ready to collaborate</p>
            <h3 className="mt-4 text-4xl font-black text-white light:text-slate-950">Full Stack Developer + UI/UX Designer</h3>
            <p className="mt-5 max-w-2xl leading-8 text-slate-300 light:text-slate-600">
              I can support complete development workflows from idea, UI/UX, prototype, frontend, backend, database, testing, deployment, and documentation.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {['Web Apps', 'Mobile Apps', 'UI/UX Design'].map((item) => <div key={item} className="mini-card">{item}</div>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
