"use client";

import { useState, type KeyboardEvent } from "react";
import { PRINT_COLLECTIONS, type PrintCollection } from "@/data/catalog";

interface SwatchSwitcherProps {
  onSelectCollection: (collectionName: string, colorwayLabel?: string) => void;
}

type PreviewMode = "actual" | "loupe" | "tile";

export function SwatchSwitcher({ onSelectCollection }: SwatchSwitcherProps) {
  const [activeId, setActiveId] = useState<string>(PRINT_COLLECTIONS[0].id);
  const [colorwayByCollection, setColorwayByCollection] = useState<
    Record<string, string>
  >({});
  const [previewMode, setPreviewMode] = useState<PreviewMode>("actual");

  const activeIndex = PRINT_COLLECTIONS.findIndex((item) => item.id === activeId);
  const active: PrintCollection =
    PRINT_COLLECTIONS[activeIndex >= 0 ? activeIndex : 0];

  const activeColorwayId =
    colorwayByCollection[active.id] || active.colorways[0].id;
  const activeColorway =
    active.colorways.find((c) => c.id === activeColorwayId) ||
    active.colorways[0];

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
            Select a swatch strip to inspect repeat geometry, colorway lab dips, and base cloth pairings.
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
          <div className="swatch-stage-visual">
            <div className="swatch-preview proof-marks">
              {previewMode === "tile" ? (
                <div
                  className="swatch-tile-grid"
                  style={{
                    backgroundImage: `url(${active.image})`,
                    filter: activeColorway.filterCss,
                  }}
                  role="img"
                  aria-label={`${active.imageAlt} — tiled repeat view`}
                />
              ) : (
                <img
                  src={active.image}
                  alt={active.imageAlt}
                  width={800}
                  height={600}
                  className={previewMode === "loupe" ? "is-loupe" : ""}
                  style={{ filter: activeColorway.filterCss }}
                />
              )}
              <span className="swatch-tcx-tag pencilled">
                {activeColorway.tcx}
              </span>
            </div>

            <div className="swatch-toolbar">
              <div className="swatch-scale-bar" aria-hidden="true">
                <span className="scale-rule" />
                <span className="pencilled">10 cm repeat ref</span>
              </div>

              <div className="swatch-mode-group" role="group" aria-label="Preview scale">
                {(
                  [
                    { id: "actual", label: "1× Proof" },
                    { id: "loupe", label: "2× Loupe" },
                    { id: "tile", label: "Repeat Tile" },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    className="mode-chip"
                    aria-pressed={previewMode === mode.id}
                    onClick={() => setPreviewMode(mode.id)}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="swatch-details">
            <div>
              <h3>{active.name}</h3>
              <p className="meta">{active.edition}</p>
            </div>

            <p>{active.summary}</p>

            <div className="colorway-block">
              <span className="meta">
                Colorway: <strong style={{ color: "var(--color-ink)", fontWeight: 400 }}>{activeColorway.name}</strong>
              </span>
              <div className="colorway-chips" role="group" aria-label="Select colorway">
                {active.colorways.map((cw) => {
                  const isCurrent = cw.id === activeColorway.id;
                  return (
                    <button
                      key={cw.id}
                      type="button"
                      className="colorway-chip"
                      aria-pressed={isCurrent}
                      onClick={() =>
                        setColorwayByCollection((prev) => ({
                          ...prev,
                          [active.id]: cw.id,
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
                  );
                })}
              </div>
            </div>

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
                onClick={() =>
                  onSelectCollection(
                    active.name,
                    `${activeColorway.name} (${activeColorway.tcx})`
                  )
                }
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
