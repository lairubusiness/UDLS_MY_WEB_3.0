import { Mark, PButton } from "./ui";

const LINKS = [
  ["about", "About"],
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["education", "Education"],
  ["contact", "Contact"],
];

export default function Nav() {
  return (
    <header className="nav-wrap">
      <nav className="pill" aria-label="Primary">
        <a className="brand" href="#home" data-nav="home" aria-label="Back to top">
          <Mark style={{ fontSize: "19px" }} />
        </a>
        <div className="links" id="links">
          {LINKS.map(([id, label]) => (
            <a key={id} href={"#" + id} data-nav={id}>{label}</a>
          ))}
        </div>
        <button className="burger" id="burger" aria-expanded="false" aria-controls="links">Menu</button>
        <PButton className="sm light" href="#contact" data-nav="contact">Hire me</PButton>
      </nav>
    </header>
  );
}
