import { BtnLabel } from "./ui";

export default function Contact() {
  return (
    <section className="blk" id="contact" style={{ background: "var(--surface)" }}>
      <div className="wrap">
        <div className="eyebrow reveal">Contact</div>
        <h2 className="big reveal">Ready to <em>collaborate</em>?</h2>
        <div className="contact reveal">
          <ul className="clist">
            <li><small>Email</small><a href="mailto:udlsandaruwan@gmail.com">udlsandaruwan@gmail.com</a><button className="copy" data-copy="udlsandaruwan@gmail.com" type="button">Copy</button></li>
            <li><small>Phone</small><a href="tel:+94762783426">+94 76 278 3426</a><button className="copy" data-copy="+94762783426" type="button">Copy</button></li>
            <li><small>WhatsApp</small><a href="https://wa.me/94762783426" target="_blank" rel="noopener">Message on WhatsApp</a><span></span></li>
            <li><small>Location</small><span style={{ font: "600 18px var(--display)" }}>Colombo, Sri Lanka</span><span></span></li>
            <li><small>GitHub</small><a href="https://github.com/lairubusiness" target="_blank" rel="noopener">lairubusiness</a><span></span></li>
            <li><small>LinkedIn</small><a href="https://www.linkedin.com/in/lahiru-sandaruwan-633781225" target="_blank" rel="noopener">lahiru-sandaruwan</a><span></span></li>
          </ul>
          <form id="form" noValidate>
            <label htmlFor="fName">Your name<input id="fName" name="name" autoComplete="name" required /></label>
            <label htmlFor="fEmail">Your email<input id="fEmail" name="email" type="email" autoComplete="email" required /></label>
            <label htmlFor="fMsg">Project details<textarea id="fMsg" name="message" required placeholder="What are you building, and when do you need it?"></textarea></label>
            <div style={{ display: "flex", gap: "14px", alignItems: "center", flexWrap: "wrap" }}>
              <button className="pbtn solid" type="submit"><BtnLabel>Send message</BtnLabel></button>
              <span className="status" id="status" role="status"></span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
