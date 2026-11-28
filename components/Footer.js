import { Mark, BtnLabel } from "./ui";

const LI = "https://www.linkedin.com/in/lahiru-sandaruwan-633781225";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="glass" id="glass">
          <div className="gtop">
            <div className="gbrand">
              <a className="logo" href="#home" data-nav="home"><Mark />Lahiru Sandaruwan</a>
              <p>Full-stack software, crafted with care for clients and teams that love detail.</p>
              <form className="gform" id="gform" noValidate>
                <label className="sr" htmlFor="gEmail">Your email</label>
                <input id="gEmail" type="email" placeholder="Your email" autoComplete="email" />
                <button className="pbtn sm" type="submit"><BtnLabel>Let’s talk</BtnLabel></button>
              </form>
            </div>
            <div className="gcols">
              <div><h4>Navigate</h4><ul>
                <li><a href="#home" data-nav="home">Home</a></li><li><a href="#about" data-nav="about">About</a></li><li><a href="#skills" data-nav="skills">Skills</a></li><li><a href="#experience" data-nav="experience">Experience</a></li></ul></div>
              <div><h4>Work</h4><ul>
                <li><a href="#projects" data-nav="projects">Projects</a></li><li><a href="#education" data-nav="education">Education</a></li><li><a href="#services" data-nav="services">Services</a></li><li><a href="#contact" data-nav="contact">Contact</a></li></ul></div>
              <div><h4>Elsewhere</h4><ul>
                <li><a href="https://github.com/lairubusiness" target="_blank" rel="noopener">GitHub</a></li><li><a href="https://github.com/codecraftsolutions6-del" target="_blank" rel="noopener">Code Craft GitHub</a></li><li><a href={LI} target="_blank" rel="noopener">LinkedIn</a></li><li><a href="https://www.thecodecraftsolutions.com" target="_blank" rel="noopener">Code Craft Solutions</a></li></ul></div>
            </div>
          </div>
          <div className="gbot">
            <span>© <span id="yr">2026</span> U.D. Lahiru Sandaruwan. <b>Built by Code Craft Solutions</b></span>
            <div className="soc">
              <a href="https://github.com/lairubusiness" target="_blank" rel="noopener" aria-label="GitHub"><svg viewBox="0 0 24 24"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" /></svg></a>
              <a href={LI} target="_blank" rel="noopener" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" /></svg></a>
              <a href="mailto:udlsandaruwan@gmail.com" aria-label="Email"><svg viewBox="0 0 24 24"><path d="M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-13zm2.2.5L12 12.2 19.8 6H4.2zm15.8 2.3-7.4 5.9a1 1 0 0 1-1.2 0L4 8.3V18h16V8.3z" /></svg></a>
              <a href="https://wa.me/94762783426" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.4A9.9 9.9 0 1 0 12.04 2zm0 1.8a8.1 8.1 0 1 1-4.2 15l-.3-.18-3.1.82.83-3.02-.2-.31a8.1 8.1 0 0 1 6.97-12.3zM8.6 7.5c-.2 0-.5.07-.75.35-.25.27-.97.95-.97 2.3s1 2.7 1.13 2.88c.14.18 1.94 3.1 4.8 4.23 2.37.93 2.85.75 3.37.7.52-.05 1.67-.68 1.9-1.34.24-.66.24-1.22.17-1.34-.07-.12-.25-.2-.52-.33-.28-.14-1.64-.81-1.9-.9-.25-.1-.44-.14-.62.13-.18.28-.71.9-.87 1.08-.16.19-.32.2-.6.07-.27-.14-1.17-.43-2.22-1.37-.82-.73-1.37-1.63-1.53-1.9-.16-.28-.02-.43.12-.57.12-.12.28-.32.41-.48.14-.16.18-.28.28-.46.09-.19.05-.35-.02-.49-.07-.14-.6-1.5-.84-2.04-.2-.48-.42-.49-.62-.5h-.53z" /></svg></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
