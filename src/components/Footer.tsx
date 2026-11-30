import Link from "next/link";
import { DotStarMark } from "@/components/DotStarMark";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-mast-row">
              <span className="footer-mast-brand">
                <DotStarMark size={26} className="brand-mark" />
                <span className="footer-mast">DotStar</span>
              </span>
              <span className="pencilled footer-stamp">
                Export Textile House
              </span>
            </div>

            <p className="meta footer-summary">
              Wholesale digital &amp; screen-printed yardage, bespoke repeat separations, and A3 courier strike-offs for global apparel and home brands.
            </p>

            <div className="footer-stain-strip" aria-hidden="true">
              <span className="swatch-stain-1" />
              <span className="swatch-stain-2" />
              <span className="swatch-stain-3" />
              <span className="swatch-stain-4" />
            </div>
          </div>

          <div className="footer-columns">
            <div className="footer-col">
              <h3 className="footer-col-title meta">Catalogue</h3>
              <ul className="footer-list">
                <li>
                  <Link href="/collections" className="nav-link">
                    Print Collections
                  </Link>
                </li>
                <li>
                  <Link href="/custom-prints" className="nav-link">
                    Custom Strike-Offs
                  </Link>
                </li>
                <li>
                  <Link href="/fabrics" className="nav-link">
                    Base Fabrics
                  </Link>
                </li>
                <li>
                  <Link href="/#quote" className="nav-link">
                    Request Quote
                  </Link>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h3 className="footer-col-title meta">Production</h3>
              <ul className="footer-list meta">
                <li>Digital Reactive &amp; Pigment</li>
                <li>Rotary &amp; Flatbed Screen</li>
                <li>Pantone TCX Lab Dips</li>
                <li>AQL 2.5 Roll Inspection</li>
              </ul>
            </div>

            <div className="footer-col">
              <h3 className="footer-col-title meta">Export Desk</h3>
              <dl className="footer-ledger ruled">
                <div className="footer-ledger-row">
                  <dt className="meta">Email</dt>
                  <dd className="pencilled">Info.dotstarsupport@gmail.com</dd>
                </div>
                <div className="footer-ledger-row">
                  <dt className="meta">Samples</dt>
                  <dd className="pencilled">A3 Strike-offs · 6–10 days</dd>
                </div>
                <div className="footer-ledger-row">
                  <dt className="meta">Terms</dt>
                  <dd className="pencilled">FOB · CIF · Air &amp; Sea</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <div className="footer-row">
          <p className="pencilled">
            © 2026 DotStar Textile Exports · Studio Print Archive
          </p>

          <a href="#" className="link-slate footer-top-link">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
