"use client";

import { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FabricSpecTable } from "@/components/FabricSpecTable";
import type { FabricSpec } from "@/data/catalog";

const PRINT_METHODS = [
  {
    name: "Digital Reactive",
    moq: "80 m / colorway",
    colors: "Unlimited tonal range",
    bestFor: "Cotton poplin, voile, viscose challis, modal satin",
    notes:
      "Deep fiber penetration with soft post-wash hand-feel and high rub-fastness for apparel.",
  },
  {
    name: "Digital Pigment",
    moq: "100 m / colorway",
    colors: "Unlimited · low-water",
    bestFor: "European flax linen, heavy canvas, home blends",
    notes:
      "Crisp surface definition on natural bast fibers with reduced water and steam consumption.",
  },
  {
    name: "Rotary Screen",
    moq: "300 m / colorway",
    colors: "Up to 12 screens",
    bestFor: "High-volume poplin, cambric, single jersey",
    notes:
      "Cost-efficient continuous yardage with consistent registration for seasonal bulk programs.",
  },
  {
    name: "Flatbed & Hand-Block",
    moq: "100 m / colorway",
    colors: "Up to 8 screens / blocks",
    bestFor: "Mulmul, silk-cotton, heritage border repeats",
    notes:
      "Tactile ink laydown and artisanal character suited for resort capsules and heritage collections.",
  },
];

export default function FabricsPage() {
  const [selectedFabric, setSelectedFabric] = useState<string | undefined>(
    undefined
  );

  function handleSelectFabric(fabric: FabricSpec) {
    setSelectedFabric(fabric.name);
  }

  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero">
          <div className="container">
            <div className="page-hero-grid">
              <div>
                <p className="pencilled page-kicker">
                  Greige Stock &amp; Print Specifications
                </p>
                <h1>Base fabrics &amp; export print methods.</h1>
              </div>
              <p className="lead">
                Prepared-for-print (PFP) woven and knitted qualities stocked in-house for rapid A3 strike-offs and AQL-inspected bulk yardage.
              </p>
            </div>
          </div>
        </section>

        <FabricSpecTable
          selectedFabric={selectedFabric}
          onSelectFabric={handleSelectFabric}
        />

        <section className="methods-section" aria-labelledby="methods-heading">
          <div className="container">
            <div className="section-head">
              <h2 id="methods-heading" className="section-head-title">
                Printing methods matrix
              </h2>
              <p className="lead section-head-lead">
                Matched by fiber chemistry, colorway complexity, and target export volume.
              </p>
            </div>

            <div className="methods-grid">
              {PRINT_METHODS.map((method) => (
                <article key={method.name} className="stock method-card">
                  <h3>{method.name}</h3>
                  <p className="meta">{method.notes}</p>
                  <dl className="spec-list ruled">
                    <div className="spec-row">
                      <dt>Minimum run</dt>
                      <dd>{method.moq}</dd>
                    </div>
                    <div className="spec-row">
                      <dt>Color capacity</dt>
                      <dd>{method.colors}</dd>
                    </div>
                    <div className="spec-row">
                      <dt>Recommended cloth</dt>
                      <dd>{method.bestFor}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>

            <div className="subpage-cta-band ruled">
              <div>
                <h3>Need a physical base-cloth hanger?</h3>
                <p className="meta">
                  We dispatch PFP greige swatch books with GSM, shrinkage, and wash-fastness test reports.
                </p>
              </div>
              <Link href="/#quote" className="btn">
                Request swatch hanger
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
