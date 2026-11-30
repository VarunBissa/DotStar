"use client";

import { useState } from "react";
import { FABRIC_SPECS, type FabricSpec } from "@/data/catalog";

type FilterOption = "All" | "Woven" | "Knit";

interface FabricSpecTableProps {
  selectedFabric?: string;
  onSelectFabric: (fabric: FabricSpec) => void;
}

export function FabricSpecTable({
  selectedFabric,
  onSelectFabric,
}: FabricSpecTableProps) {
  const [filter, setFilter] = useState<FilterOption>("All");

  const visibleRows =
    filter === "All"
      ? FABRIC_SPECS
      : FABRIC_SPECS.filter((row) => row.category === filter);

  return (
    <section id="fabrics" className="table-section" aria-labelledby="fabrics-heading">
      <div className="container">
        <div className="section-head">
          <h2 id="fabrics-heading" className="section-head-title">
            Base fabrics &amp; print specs
          </h2>
          <p className="lead section-head-lead">
            Prepared-for-print woven and knitted qualities stocked for rapid sampling. Select any base cloth to attach it to your quote brief.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter base fabrics">
          {(["All", "Woven", "Knit"] as const).map((option) => (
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

        <div className="table-scroll">
          <table className="spec-table">
            <thead>
              <tr>
                <th scope="col">Base fabric</th>
                <th scope="col">Construction</th>
                <th scope="col">Weight (GSM)</th>
                <th scope="col">Width</th>
                <th scope="col">Print methods</th>
                <th scope="col">Strike-off</th>
                <th scope="col">MOQ</th>
                <th scope="col">
                  <span className="sr-only">Action</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((row) => {
                const isSelected = selectedFabric === row.name;
                return (
                  <tr
                    key={row.id}
                    className={isSelected ? "spec-row-selected" : undefined}
                  >
                    <td>{row.name}</td>
                    <td>{row.construction}</td>
                    <td>{row.gsm}</td>
                    <td>{row.width}</td>
                    <td>{row.printMethods}</td>
                    <td>{row.strikeOffLead}</td>
                    <td>{row.moq}</td>
                    <td className="spec-action-cell">
                      <a
                        href="#quote"
                        className="table-select-link"
                        aria-pressed={isSelected}
                        onClick={() => onSelectFabric(row)}
                      >
                        {isSelected ? "Attached ✓" : "Select"}
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
