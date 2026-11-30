"use client";

import { useEffect, useState, type FormEvent } from "react";
import { DotStarMark } from "@/components/DotStarMark";

interface QuoteInquiryCardProps {
  selectedCollection?: string;
  selectedColorway?: string;
  selectedFabric?: string;
}

export function QuoteInquiryCard({
  selectedCollection,
  selectedColorway,
  selectedFabric,
}: QuoteInquiryCardProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [inquiryType, setInquiryType] = useState("Wholesale Print Catalog");
  const [collection, setCollection] = useState(selectedCollection || "Botanical & Resort");
  const [yardage, setYardage] = useState("150 – 500 m");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedCollection) {
      setCollection(selectedCollection);
    }
  }, [selectedCollection]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes("@")) {
      setError("Please enter your name or company and a valid business email.");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          country,
          inquiryType,
          collection,
          colorway: selectedColorway,
          fabric: selectedFabric,
          yardage,
          notes,
        }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok) {
        setError(
          data.error || "Could not send your inquiry. Please try again."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setError("Network error while sending inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="quote" className="inquiry-band" aria-labelledby="quote-heading">
      <div className="container">
        <div className="inquiry-grid">
          <div className="inquiry-intro">
            <div className="inquiry-kicker">
              <DotStarMark size={16} className="brand-mark" />
              <span className="pencilled">DotStar Export Desk</span>
            </div>
            <h2 id="quote-heading">Wholesale &amp; custom print inquiry</h2>
            <p className="lead">
              Share your target fabric, print method, or custom design brief for pricing and swatch dispatch.
            </p>
            <div className="ruled">
              <div style={{ paddingBlock: "var(--space-md)" }}>
                <p className="meta">Export desk</p>
                <p>Info.dotstarsupport@gmail.com</p>
              </div>
              <div style={{ paddingBlock: "var(--space-md)" }}>
                <p className="meta">Sample dispatch</p>
                <p>A3 strike-offs &amp; wholesale swatch books via courier</p>
              </div>
            </div>
          </div>

          <div className="stock inquiry-card">
            {submitted ? (
              <div className="form-confirmation">
                <h3>Inquiry sent to export desk</h3>
                <p>
                  Thank you, {name}. Your request for <strong>{inquiryType}</strong> ({collection}
                  {selectedColorway ? ` · ${selectedColorway}` : ""}
                  {selectedFabric ? ` on ${selectedFabric}` : ""}, {yardage}) has been emailed to our export desk.
                </p>
                <p className="meta">
                  Replies are sent directly to {email}.
                </p>
                <div>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => {
                      setSubmitted(false);
                      setNotes("");
                    }}
                  >
                    Send another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
                {(selectedColorway || selectedFabric) ? (
                  <div className="brief-attached field-full" aria-live="polite">
                    <span className="meta">Attached to brief:</span>
                    <span className="pencilled">
                      {[selectedCollection, selectedColorway, selectedFabric]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  </div>
                ) : null}

                <div className="field">
                  <label htmlFor="buyer-name">Name or company</label>
                  <input
                    id="buyer-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Atelier / Studio name"
                  />
                </div>

                <div className="field">
                  <label htmlFor="buyer-email">Business email</label>
                  <input
                    id="buyer-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sourcing@company.com"
                  />
                </div>

                <div className="field">
                  <label htmlFor="buyer-phone">Contact / WhatsApp number</label>
                  <input
                    id="buyer-phone"
                    name="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div className="field">
                  <label htmlFor="buyer-country">Destination country</label>
                  <input
                    id="buyer-country"
                    name="country"
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="e.g. United Kingdom, USA, UAE"
                  />
                </div>

                <div className="field">
                  <label htmlFor="inquiry-type">Inquiry type</label>
                  <select
                    id="inquiry-type"
                    name="inquiryType"
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                  >
                    <option value="Wholesale Print Catalog">Wholesale Print Catalog</option>
                    <option value="Custom Print Design">Custom Print Design &amp; Strike-Off</option>
                    <option value="Sample Swatch Kit">Sample Swatch Kit</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="collection-select">Collection or print style</label>
                  <select
                    id="collection-select"
                    name="collection"
                    value={collection}
                    onChange={(e) => setCollection(e.target.value)}
                  >
                    <option value="Botanical & Resort">Botanical &amp; Resort</option>
                    <option value="Geometric & Ikat">Geometric &amp; Ikat</option>
                    <option value="Heritage Floral">Heritage Floral</option>
                    <option value="Contemporary Abstract">Contemporary Abstract</option>
                    <option value="Custom Artwork Provided">Custom Artwork Provided</option>
                  </select>
                </div>

                <div className="field field-full">
                  <label htmlFor="yardage-select">Estimated yardage</label>
                  <select
                    id="yardage-select"
                    name="yardage"
                    value={yardage}
                    onChange={(e) => setYardage(e.target.value)}
                  >
                    <option value="Sample / Strike-off only">Sample / Strike-off only</option>
                    <option value="80 – 150 m">80 – 150 m</option>
                    <option value="150 – 500 m">150 – 500 m</option>
                    <option value="500 – 2,000 m">500 – 2,000 m</option>
                    <option value="2,000+ m">2,000+ m</option>
                  </select>
                </div>

                <div className="field field-full">
                  <label htmlFor="project-notes">Fabric, GSM, or quantity notes</label>
                  <textarea
                    id="project-notes"
                    name="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Specify preferred base cloth, print method, or estimated yardage."
                  />
                </div>

                {error ? (
                  <p className="form-error field-full" role="alert">
                    {error}
                  </p>
                ) : null}

                <div className="field-full">
                  <button type="submit" className="btn" disabled={submitting}>
                    {submitting ? "Sending inquiry..." : "Request wholesale quote"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
