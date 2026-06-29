import { education } from '@/data/profile';
import SectionHeader from './SectionHeader';

export default function Education() {
  return (
    <section id="education" className="section-pad">
      <SectionHeader
        eyebrow="Education"
        title="Academic background and qualifications"
        desc="Software engineering, ICT, English, computer studies, and graphic design qualifications."
      />
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] shadow-2xl backdrop-blur-xl light:border-slate-200 light:bg-white/80">
        <div className="grid grid-cols-4 bg-cyan-400/10 px-4 py-4 text-xs font-black uppercase tracking-widest text-cyan-100 light:bg-blue-50 light:text-blue-800 sm:px-6">
          <span>Year</span>
          <span>Qualification</span>
          <span>Institute</span>
          <span>Result</span>
        </div>
        {education.map(([year, qualification, institute, result]) => (
          <div key={`${year}-${qualification}`} className="education-row">
            <span className="font-black text-cyan-200 light:text-blue-700">{year}</span>
            <span className="font-semibold text-white light:text-slate-950">{qualification}</span>
            <span>{institute}</span>
            <span>{result}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
