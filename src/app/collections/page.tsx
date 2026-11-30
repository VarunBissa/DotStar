"use client";

import { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PRINT_COLLECTIONS } from "@/data/catalog";

const TECHNIQUE_FILTERS = ["All", "Digital", "Rotary", "Flatbed"] as const;
type TechniqueFilter = (typeof TECHNIQUE_FILTERS)[number];

export default function CollectionsPage() {
  const [filter, setFilter] = useState<TechniqueFilter>("All");
  const [selectedColorways, setSelectedColorways] = useState<
    Record<string, string>
  >({});

  const visibleCollections =
    filter === "All"
      ? PRINT_COLLECTIONS
      : PRINT_COLLECTIONS.filter((c) =>
          c.technique.toLowerCase().includes(filter.toLowerCase())
        );

  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero">
          <div className="container">
            <div className="page-hero-grid">
              <div>
                <p className="pencilled page-kicker">
                  Archive Edition 01 · Wholesale Print Library
                </p>
                <h1>Print collections &amp; seasonal repeats.</h1>
              </div>
              <p className="lead">
                Browse our studio-archived print series across digital reactive, rotary screen, and artisanal block runs. Every design is delivered with seamless repeats and Pantone TCX colorways.
              </p>
            </div>

            <div
              className="filter-bar"
              role="group"
              aria-label="Filter collections by print method"
              style={{ marginTop: "var(--space-xl)", marginBottom: 0 }}
            >
              {TECHNIQUE_FILTERS.map((option) => (
                <button
                  key={option}
                  type="button"
                  className="filter-chip"
                  aria-pressed={filter === option}
                  onClick={() => setFilter(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="archive-section" aria-label="Print archive cards">
          <div className="container">
            <div className="archive-grid">
              {visibleCollections.map((collection) => {
                const activeCwId =
                  selectedColorways[collection.id] ||
                  collection.colorways[0].id;
                const activeCw =
                  collection.colorways.find((c) => c.id === activeCwId) ||
                  collection.colorways[0];

                return (
                  <article key={collection.id} className="stock archive-card">
                    <div className="archive-visual proof-marks">
                      <img
                        src={collection.image}
                        alt={collection.imageAlt}
                        width={800}
                        height={600}
                        style={{ filter: activeCw.filterCss }}
                      />
                      <span className="swatch-tcx-tag pencilled">
                        {activeCw.tcx}
                      </span>
                    </div>

                    <div className="archive-body">
                      <div className="archive-head">
                        <span
                          className={`swatch-stain ${collection.stainClass}`}
                          aria-hidden="true"
                        />
                        <div className="archive-title-row">
                          <h2>{collection.name}</h2>
                          <span className="pencilled">{collection.edition}</span>
                        </div>
                      </div>

                      <p className="meta">{collection.summary}</p>

                      <div className="colorway-chips" role="group" aria-label={`Colorways for ${collection.name}`}>
                        {collection.colorways.map((cw) => (
                          <button
                            key={cw.id}
                            type="button"
                            className="colorway-chip"
                            aria-pressed={cw.id === activeCw.id}
                            onClick={() =>
                              setSelectedColorways((prev) => ({
                                ...prev,
                                [collection.id]: cw.id,
                              }))
                            }
                          >
                            <span
                              className="colorway-dot"
                              style={{
                                background: `linear-gradient(135deg, ${cw.hex} 50%, ${cw.accentHex} 50%)`,
                              }}
                              aria-hidden="true"
                            />
                            <span>{cw.name}</span>
                          </button>
                        ))}
                      </div>

                      <dl className="spec-list ruled">
                        <div className="spec-row">
                          <dt>Method</dt>
                          <dd>{collection.technique}</dd>
                        </div>
                        <div className="spec-row">
                          <dt>Repeat</dt>
                          <dd>{collection.repeatSize}</dd>
                        </div>
                        <div className="spec-row">
                          <dt>Base cloths</dt>
                          <dd>{collection.baseFabrics}</dd>
                        </div>
                        <div className="spec-row">
                          <dt>Export MOQ</dt>
                          <dd>{collection.moq}</dd>
                        </div>
                      </dl>

                      <div className="archive-actions">
                        <Link href="/#quote" className="btn">
                          Request strike-off
                        </Link>
                        <Link href="/fabrics" className="link-slate">
                          View base fabrics
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
