import { withBasePath } from "@/data/catalog";

export function Hero() {
  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <h1>Wholesale textile prints, engineered for export.</h1>
            <p className="lead">
              Original patterns, digital and screen printing, and custom strike-offs for global apparel and home brands.
            </p>
            <div className="hero-actions">
              <a href="#quote" className="btn">
                Request a quote
              </a>
              <a href="#collections" className="link-slate">
                Explore print collections
              </a>
            </div>
            <dl className="hero-ledger ruled" aria-label="Export capabilities">
              <div className="hero-ledger-item">
                <dt className="meta">Wholesale MOQ</dt>
                <dd className="pencilled">From 80 m / colorway</dd>
              </div>
              <div className="hero-ledger-item">
                <dt className="meta">A3 strike-offs</dt>
                <dd className="pencilled">6 – 10 days dispatch</dd>
              </div>
              <div className="hero-ledger-item">
                <dt className="meta">Dye standards</dt>
                <dd className="pencilled">Pantone TCX · Reactive</dd>
              </div>
            </dl>
          </div>

          <figure className="stock hero-mat">
            <div className="hero-frame proof-marks">
              <img
                src={withBasePath("/images/slots/hero-print-mat.svg")}
                alt="Matted textile print swatch showing botanical and geometric repeat work"
                width={800}
                height={600}
              />
            </div>
            <figcaption className="hero-caption">
              <span className="meta">Archive print study on combed cotton poplin</span>
              <span className="pencilled">Edition 01 / Export desk</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
