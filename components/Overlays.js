/* Loader, stardust canvas and page-curtain layers. */

export function Loader() {
  return (
    <>
      <noscript dangerouslySetInnerHTML={{ __html: "<style>#loader{display:none}html.loading{overflow:auto}</style>" }} />
      <div id="loader" role="status" aria-live="polite">
        <div className="spin" aria-hidden="true">
          {Array.from({ length: 14 }, (_, i) => (
            <i key={i} style={{ "--i": i }} />
          ))}
        </div>
        <p>Loading...</p>
      </div>
      <canvas id="dust" aria-hidden="true" />
    </>
  );
}

export function Curtain() {
  return (
    <>
      <div id="pt" aria-hidden="true" />
      <div id="ptl" aria-hidden="true" />
    </>
  );
}
