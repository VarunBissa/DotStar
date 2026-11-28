"use client";

import { useState, type KeyboardEvent } from "react";
import { PRINT_COLLECTIONS, type PrintCollection } from "@/data/catalog";

interface SwatchSwitcherProps {
  onSelectCollection: (collectionName: string) => void;
}

export function SwatchSwitcher({ onSelectCollection }: SwatchSwitcherProps) {
  const [activeId, setActiveId] = useState<string>(PRINT_COLLECTIONS[0].id);

  const activeIndex = PRINT_COLLECTIONS.findIndex((item) => item.id === activeId);
  const active: PrintCollection =
    PRINT_COLLECTIONS[activeIndex >= 0 ? activeIndex : 0];

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      const next = PRINT_COLLECTIONS[(index + 1) % PRINT_COLLECTIONS.length];
      setActiveId(next.id);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      const prev =
        PRINT_COLLECTIONS[
          (index - 1 + PRINT_COLLECTIONS.length) % PRINT_COLLECTIONS.length
        ];
      setActiveId(prev.id);
    }
  }

  return (
    <section
      id="collections"
      className="swatch-section"
      aria-labelledby="collections-heading"
    >
      <div className="container">
        <div className="section-head">
          <h2 id="collections-heading" className="section-head-title">
            Wholesale print collections
          </h2>
          <p className="lead section-head-lead">
            Select a swatch strip to inspect repeat geometry, print technique, and base cloth pairings.
          </p>
        </div>

        <div
          className="swatch-rail"
          role="tablist"
          aria-label="Wholesale print collections"
        >
          {PRINT_COLLECTIONS.map((collection, index) => {
            const isSelected = collection.id === active.id;
            return (
              <button
                key={collection.id}
                type="button"
                role="tab"
                id={`tab-${collection.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${collection.id}`}
                tabIndex={isSelected ? 0 : -1}
                className="swatch-tab"
                onClick={() => setActiveId(collection.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
              >
                <span className={`swatch-stain ${collection.stainClass}`} aria-hidden="true" />
                <h3>{collection.name}</h3>
                <span className="pencilled">{collection.edition}</span>
              </button>
            );
          })}
        </div>

        <div
          id={`panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${active.id}`}
          className="stock swatch-stage"
        >
          <div className="swatch-preview">
            <img
              src={active.image}
              alt={active.imageAlt}
              width={800}
              height={600}
            />
          </div>

          <div className="swatch-details">
            <div>
              <h3>{active.name}</h3>
              <p className="meta">{active.edition}</p>
            </div>

            <p>{active.summary}</p>

            <dl className="spec-list ruled">
              <div className="spec-row">
                <dt>Print method</dt>
                <dd>{active.technique}</dd>
              </div>
              <div className="spec-row">
                <dt>Repeat size</dt>
                <dd>{active.repeatSize}</dd>
              </div>
              <div className="spec-row">
                <dt>Recommended base</dt>
                <dd>{active.baseFabrics}</dd>
              </div>
              <div className="spec-row">
                <dt>Export MOQ</dt>
                <dd>{active.moq}</dd>
              </div>
            </dl>

            <div>
              <a
                href="#quote"
                className="btn"
                onClick={() => onSelectCollection(active.name)}
              >
                Inquire about {active.name}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
