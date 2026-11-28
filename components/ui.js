/* Small shared pieces of markup, identical to the original HTML. */

/* Hidden SVG sprite with the fallback "LD" mark (shown only if the logo image fails). */
export function LogoSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <symbol id="ld" viewBox="0 0 64 40">
        <path d="M7 5v27h15" fill="none" stroke="#fff" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M32 5h9a13.5 13.5 0 0 1 0 27H32z" fill="none" stroke="#fff" strokeWidth="6.5" strokeLinejoin="round" />
        <rect x="29" y="29" width="7" height="7" fill="#7a3dff" />
      </symbol>
    </svg>
  );
}

/* Logo mark: SVG fallback + real logo image (src is set by the effects script). */
export function Mark({ style }) {
  return (
    <span className="mark" style={style}>
      <svg aria-hidden="true"><use href="#ld" /></svg>
      <img data-logo="" alt="" />
    </span>
  );
}

/* Arrow label used inside every pixel button. */
export function BtnLabel({ children }) {
  return (
    <span className="lbl">
      <i className="ar ar-out">↗</i>
      <i className="ar ar-in">→</i>
      <b>{children}</b>
    </span>
  );
}

/* Pixel button rendered as a link. */
export function PButton({ className = "", children, ...rest }) {
  return (
    <a className={("pbtn " + className).trim()} {...rest}>
      <BtnLabel>{children}</BtnLabel>
    </a>
  );
}
