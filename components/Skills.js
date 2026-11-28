import { SKILLS, AI } from "@/data/content";

export default function Skills() {
  return (
    <section className="blk" id="skills" style={{ background: "var(--surface)" }}>
      <div className="wrap">
        <div className="eyebrow reveal">Skills</div>
        <h2 className="big reveal">The stack I <em>ship</em> with.</h2>
        <div className="skill-grid reveal" id="skillGrid">
          {SKILLS.map(([title, items]) => (
            <div className="skill" key={title}>
              <h3>{title}</h3>
              <div className="chips">{items.map((c) => <span key={c}>{c}</span>)}</div>
            </div>
          ))}
          <div className="skill" style={{ gridColumn: "1/-1" }}>
            <h3>AI-assisted development</h3>
            <div className="chips">{AI.map((c) => <span key={c}>{c}</span>)}</div>
          </div>
        </div>
        <div className="soft reveal">
          <b>Working style</b><span>Problem solving</span><span>Team collaboration</span><span>Communication</span><span>Time management</span><span>Client communication</span><span>Project management</span><span>Leadership</span><span>Creative thinking</span>
        </div>
      </div>
    </section>
  );
}
