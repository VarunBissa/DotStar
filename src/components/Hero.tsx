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
          </div>

          <figure className="stock hero-mat">
            <div className="hero-frame">
              <img
                src="/images/slots/hero-print-mat.svg"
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
