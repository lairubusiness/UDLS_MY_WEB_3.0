import { EDU } from "@/data/content";

export default function Education() {
  return (
    <section className="blk" id="education">
      <div className="wrap">
        <div className="eyebrow reveal">Education</div>
        <h2 className="big reveal">Learning, <em>level</em> by level.</h2>
        <div className="edu-top reveal">
          <div className="edu-card hi"><small>2023 – 2025</small><h3>BSc (Hons) Software Engineering</h3><p>Kingston University (UK)</p><span className="grade">First Class</span></div>
          <div className="edu-card"><small>2023 – 2024</small><h3>HND in Software Engineering</h3><p>ESOFT Metro Campus</p><span className="grade">Merit</span></div>
        </div>
        <div className="edu-list reveal" id="eduList">
          {EDU.map((e) => (
            <div className="edu-row" key={e[1]}>
              <time>{e[0]}</time><b>{e[1]}</b><span>{e[2]}</span><em>{e[3]}</em>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
