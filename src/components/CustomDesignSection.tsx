import { CUSTOM_STEPS, withBasePath } from "@/data/catalog";

export function CustomDesignSection() {
  return (
    <section
      id="custom-prints"
      className="custom-section"
      aria-labelledby="custom-heading"
    >
      <div className="container">
        <div className="custom-grid">
          <figure className="stock custom-visual">
            <div className="custom-frame">
              <img
                src={withBasePath("/images/slots/custom-atelier.svg")}
                alt="Custom textile pattern separation and strike-off studio layout"
                width={640}
                height={800}
              />
            </div>
            <figcaption className="hero-caption">
              <span className="meta">CAD repeat separation and strike-off desk</span>
              <span className="pencilled">Custom runs</span>
            </figcaption>
          </figure>

          <div>
            <h2 id="custom-heading">Custom designs &amp; strike-offs</h2>
            <p className="lead" style={{ marginTop: "var(--space-md)" }}>
              Exclusive pattern development from your artwork or brief, sampled on your exact base fabric before bulk.
            </p>

            <ol className="custom-steps ruled">
              {CUSTOM_STEPS.map((item) => (
                <li key={item.step} className="custom-step">
                  <span className="step-num" aria-hidden="true">
                    {item.step}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p className="meta" style={{ marginTop: "var(--space-xs)" }}>
                      {item.detail}
                    </p>
                    <p className="pencilled step-deliverable">
                      {item.deliverable}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
