"use client";

import { useEffect, useState, type FormEvent } from "react";

interface QuoteInquiryCardProps {
  selectedCollection?: string;
}

export function QuoteInquiryCard({ selectedCollection }: QuoteInquiryCardProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [inquiryType, setInquiryType] = useState("Wholesale Print Catalog");
  const [collection, setCollection] = useState(selectedCollection || "Botanical & Resort");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedCollection) {
      setCollection(selectedCollection);
    }
  }, [selectedCollection]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes("@")) {
      setError("Please enter your name or company and a valid business email.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  return (
    <section id="quote" className="inquiry-band" aria-labelledby="quote-heading">
      <div className="container">
        <div className="inquiry-grid">
          <div className="inquiry-intro">
            <h2 id="quote-heading">Wholesale &amp; custom print inquiry</h2>
            <p className="lead">
              Share your target fabric, print method, or custom design brief for pricing and swatch dispatch.
            </p>
            <div className="ruled">
              <div style={{ paddingBlock: "var(--space-md)" }}>
                <p className="meta">Export desk</p>
                <p>export@dotstar.example</p>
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
                <h3>Inquiry recorded for review</h3>
                <p>
                  Thank you, {name}. Your request for <strong>{inquiryType}</strong> ({collection}) has been prepared for our export desk.
                </p>
                <p className="meta">
                  Note: Connect this form to your backend endpoint or email service before going live.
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

                <div className="field field-full">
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
                  <button type="submit" className="btn">
                    Request wholesale quote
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
