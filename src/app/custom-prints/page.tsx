import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CustomDesignSection } from "@/components/CustomDesignSection";

const ARTWORK_SPECS = [
  {
    label: "File formats",
    value: "Layered PSD, TIFF, AI, or EPS (300 DPI at 1:1 print scale)",
  },
  {
    label: "Color profiles",
    value: "Pantone TPX / TCX codes or Adobe RGB 1998 reference",
  },
  {
    label: "Repeat types",
    value: "Straight, half-drop, brick, or engineered placement panels",
  },
  {
    label: "Lab-dip turnaround",
    value: "4–5 business days for CAD separations & digital color chips",
  },
  {
    label: "A3 strike-off dispatch",
    value: "6–10 business days via DHL / FedEx on target greige cloth",
  },
  {
    label: "Bulk production",
    value: "18–25 days post strike-off approval · AQL 2.5 inspected",
  },
];

export default function CustomPrintsPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero">
          <div className="container">
            <div className="page-hero-grid">
              <div>
                <p className="pencilled page-kicker">
                  Bespoke Studio · CAD to Bulk
                </p>
                <h1>Custom pattern development &amp; strike-offs.</h1>
              </div>
              <p className="lead">
                From hand-painted moodboards to press-ready color separations, our textile desk prepares exclusive prints calibrated to your base fabric and seasonal palette.
              </p>
            </div>
          </div>
        </section>

        <CustomDesignSection />

        <section className="inquiry-band" aria-labelledby="checklist-heading">
          <div className="container">
            <div className="inquiry-grid">
              <div className="inquiry-intro">
                <h2 id="checklist-heading">Artwork &amp; lead-time ledger</h2>
                <p className="lead">
                  Follow these technical specifications when sharing custom files to avoid re-sampling delays.
                </p>
                <div>
                  <Link href="/#quote" className="btn">
                    Submit custom brief
                  </Link>
                </div>
              </div>

              <div className="stock inquiry-card">
                <dl className="spec-list ruled">
                  {ARTWORK_SPECS.map((item) => (
                    <div key={item.label} className="spec-row">
                      <dt>{item.label}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
