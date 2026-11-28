import { Fragment } from "react";
import { PROJECTS } from "@/data/content";

/* Splits a title into word and letter spans so the effects script can ripple each letter. */
function Words({ text }) {
  const words = text.split(" ");
  return words.map((w, wi) => (
    <Fragment key={wi}>
      <span className="w">
        {Array.from(w).map((c, ci) => <span className="ch" key={ci}>{c}</span>)}
      </span>
      {wi < words.length - 1 ? " " : null}
    </Fragment>
  ));
}

export default function Projects() {
  return (
    <section className="blk" id="projects" style={{ background: "var(--surface)" }}>
      <div className="wrap">
        <div className="eyebrow reveal">Projects</div>
        <h2 className="big reveal">Selected <em>work</em>, 11 builds.</h2>
        <p className="lead reveal" style={{ marginTop: "20px" }}>Keep scrolling. The list rolls on a double wave and the cover dissolves pixel by pixel into each project. Click a title to jump to it.</p>
      </div>
      <div className="pscroll" id="pscroll">
        <div className="psticky" id="psticky">
          <div className="wrap work">
            <div className="plist-wrap" id="plistWrap">
              <i className="pbar" id="pbar"></i>
              <ol className="plist" id="plist">
                {PROJECTS.map((p, i) => (
                  <li key={p.n}>
                    <button className="pitem" type="button" data-i={i} aria-label={p.n}>
                      <small>{(i < 9 ? "0" : "") + (i + 1)}</small>
                      <span className="pt" aria-hidden="true"><Words text={p.n} /></span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
            <div className="pview">
              <div className="cvs"><canvas id="cvProj" aria-label="Project cover"></canvas></div>
              <div className="pdetail" aria-live="polite">
                <span className="type" id="pType"></span>
                <h3 id="pTitle"></h3>
                <p id="pDesc"></p>
                <div className="chips" id="pTech"></div>
                <div className="links2" id="pLinks"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
