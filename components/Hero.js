import { Mark, PButton } from "./ui";
import { STACK } from "@/data/content";

export default function Hero() {
  return (
    <>
      <section className="hero" id="home">
        <div className="wrap">
          <span className="badge rise" style={{ "--i": 0 }}><i></i>Available for full-stack projects</span>
          <div className="greet rise" style={{ "--i": 1 }}><span>Hi I’m</span><Mark /></div>

          <div className="stage-wrap rise" style={{ "--i": 2 }}>
            <div className="stage">
              <svg className="name" viewBox="0 0 1000 250" role="img" aria-label="Lahiru">
                <text x="0" y="226" textLength="1000" lengthAdjust="spacingAndGlyphs">LAHIRU</text>
              </svg>
              <div className="portrait" id="portrait">
                <img id="portraitImg" alt="Portrait of U.D. Lahiru Sandaruwan in a suit and tie" />
              </div>
            </div>
          </div>

          <div className="hero-copy">
            <div className="rise" style={{ "--i": 3 }}>
              <h1>U.D. Lahiru Sandaruwan, <em>Associate Software Engineer</em> and Full-Stack Developer.</h1>
              <p>I design and build scalable, secure and user-friendly web, mobile and desktop software, from the first client call to deployment and support.</p>
              <div className="roles"><span>Software Engineer</span><span>UI/UX Designer</span><span>Graphic Designer</span></div>
            </div>
            <div className="hero-side rise" style={{ "--i": 4 }}>
              <div className="orb" id="orb" aria-hidden="true"></div>
              <div className="cta">
                <PButton className="solid" href="#projects" data-nav="projects">View Projects</PButton>
                <PButton href="#contact" data-nav="contact">Contact Me</PButton>
                <PButton href="https://github.com/lairubusiness" target="_blank" rel="noopener">GitHub</PButton>
              </div>
            </div>
          </div>

          <div className="stats reveal">
            <div><b>First Class</b><span>BSc (Hons) Software Engineering, Kingston University (UK)</span></div>
            <div><b>2023+</b><span>Building and shipping client projects with Code Craft Solutions</span></div>
            <div><b>10+</b><span>Portfolio projects across web, mobile and desktop</span></div>
            <div><b>Web · Mobile · UI</b><span>Full-stack engineering with design in the same hands</span></div>
          </div>
        </div>
      </section>

      <div className="marquee" aria-label="Technologies">
        <div className="marquee-track" id="marquee">
          {STACK.concat(STACK).map((s, i) => <span key={i}>{s}</span>)}
        </div>
      </div>
    </>
  );
}
