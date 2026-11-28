export default function About() {
  return (
    <section className="blk" id="about">
      <div className="wrap">
        <div className="eyebrow reveal">About</div>
        <h2 className="big reveal">Developer mindset with <em>design</em> creativity.</h2>
        <div className="about-grid reveal">
          <div>
            <p>I’m an Associate Software Engineer and Full-Stack Developer with a First Class BSc (Hons) in Software Engineering from Kingston University (UK). My experience comes from startup and project-driven work, building web and mobile applications for real clients.</p>
            <p>I founded Code Craft Solutions, where I handle frontend and backend development, RESTful APIs, database integration, authentication, third-party integrations, testing, debugging and cloud deployment. I also design the interfaces, so a project stays consistent from wireframe to production.</p>
            <p>I use modern AI-powered tools every day to move faster, and I still review, test and document everything that ships.</p>
          </div>
          <dl className="facts">
            <div><dt>Based in</dt><dd>Colombo, Sri Lanka (remote, project-based)</dd></div>
            <div><dt>Company</dt><dd>Founder, Code Craft Solutions</dd></div>
            <div><dt>Focus</dt><dd>React.js, Next.js, Node.js, REST APIs, mobile apps</dd></div>
            <div><dt>Also</dt><dd>UI/UX, prototypes, branding and graphic design</dd></div>
            <div><dt>Languages</dt><dd>Sinhala (native), English (fluent)</dd></div>
          </dl>
        </div>

        <div className="services reveal" id="services">
          <div className="svc"><small>01</small><h3>Full-Stack Web Development</h3><p>Websites, dashboards, e-commerce, admin panels and business management systems built on React.js, Next.js and Node.js.</p></div>
          <div className="svc"><small>02</small><h3>Mobile App Development</h3><p>React Native and Flutter apps with APIs, authentication and real-time data.</p></div>
          <div className="svc"><small>03</small><h3>UI/UX and Graphic Design</h3><p>Wireframes, prototypes, digital artwork, branding, posters and interface design.</p></div>
          <div className="svc"><small>04</small><h3>Cloud Deployment</h3><p>Live in production on Vercel, Firebase Hosting, AWS and Google Cloud Platform, with post-delivery support.</p></div>
        </div>
      </div>
    </section>
  );
}
