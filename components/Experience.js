const POINTS = [
  "Founded and run a software development and IT solutions business delivering project-based digital products.",
  "Design and build responsive full-stack web apps and mobile apps with React.js, Next.js, React Native, Flutter, Node.js and PHP.",
  "Build RESTful APIs, backend services, database structures, authentication systems and third-party integrations.",
  "Manage application data in MySQL, MongoDB, Firebase Firestore, Supabase and SQLite.",
  "Built an internal business administration system for client information, project orders, payment records and operations.",
  "Deploy and maintain applications on Vercel, Firebase Hosting, AWS and Google Cloud Platform.",
  "Work directly with clients to gather requirements, define scope, propose technical solutions and deliver finished projects.",
  "Test, debug, document and improve systems, and design UI/UX and branding for selected clients.",
];

const STEPS = [
  ["Consult", "Requirements and scope with the client"],
  ["Design", "Wireframes, prototypes and system diagrams"],
  ["Build", "Frontend, API, database and authentication"],
  ["Deploy", "Vercel, Firebase, AWS or GCP"],
  ["Support", "Testing, maintenance and documentation"],
];

export default function Experience() {
  return (
    <section className="blk" id="experience">
      <div className="wrap">
        <div className="eyebrow reveal">Experience</div>
        <h2 className="big reveal">Building a studio, <em>one</em> project at a time.</h2>
        <div className="exp reveal">
          <div>
            <h3>Code Craft Solutions</h3>
            <div className="role">Founder and Full-Stack Developer</div>
            <div className="meta">
              <span>2023 – Present</span>
              <span>Self-employed · Remote · Project-based</span>
              <a href="https://www.thecodecraftsolutions.com" target="_blank" rel="noopener">thecodecraftsolutions.com</a>
            </div>
          </div>
          <ul>{POINTS.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
        <div className="process reveal" aria-label="How a project runs">
          {STEPS.map(([b, s]) => <div key={b}><b>{b}</b><span>{s}</span></div>)}
        </div>
      </div>
    </section>
  );
}
