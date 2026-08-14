"use client";

import { FormEvent, useState } from "react";

const services = [
  {
    number: "01",
    title: "Buying a home",
    copy: "Get a clear plan, a focused property search, and steady guidance from the first showing to possession day.",
    link: "Start my search",
  },
  {
    number: "02",
    title: "Selling your home",
    copy: "Position your property with thoughtful preparation, strategic marketing, and communication you can count on.",
    link: "Plan my sale",
  },
  {
    number: "03",
    title: "Building your portfolio",
    copy: "Explore Edmonton-area opportunities with your goals, numbers, and long-term plan at the centre of the conversation.",
    link: "Discuss investing",
  },
];

const communities = [
  { name: "Southwest Edmonton", note: "New communities, family homes & growing amenities", code: "SW" },
  { name: "Beaumont", note: "Small-city character with quick Edmonton access", code: "BM" },
  { name: "Leduc", note: "Connected living close to YEG and employment hubs", code: "LD" },
  { name: "Sherwood Park", note: "Established neighbourhoods east of the city", code: "SP" },
];

const assetBase = process.env.NEXT_PUBLIC_ASSET_BASE ?? "";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  function submitLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent("New consultation request from the website");
    const body = encodeURIComponent(
      [
        `Name: ${form.get("name")}`,
        `Contact: ${form.get("contact")}`,
        `Goal: ${form.get("goal")}`,
        `Budget: ${form.get("budget") || "Not provided"}`,
        `Preferred area: ${form.get("area") || "Open to options"}`,
        `Notes: ${form.get("notes") || "None"}`,
      ].join("\n"),
    );
    setSent(true);
    window.location.href = `mailto:Homesbymand@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Mandeep Singh home">
          <span className="brand-mark"><span>MS</span></span>
          <span className="brand-text">
            <strong>Mandeep Singh</strong>
            <small>Edmonton Real Estate</small>
          </span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Primary navigation">
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#areas" onClick={() => setMenuOpen(false)}>Areas</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let&apos;s talk <span>↗</span></a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div
          className="hero-image"
          role="img"
          aria-label="Edmonton skyline and North Saskatchewan River Valley"
          style={{ backgroundImage: `url("${assetBase}/edmonton-river-valley.jpg")` }}
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow"><span /> Edmonton &amp; surrounding communities</p>
          <h1>Move with<br /><em>confidence.</em></h1>
          <p className="hero-copy">
            Clear answers. Local guidance. A real estate experience built around where you want to go next.
          </p>
          <div className="hero-actions">
            <a className="button button-gold" href="#contact">Find my next home <span>→</span></a>
            <a className="text-link" href="tel:+17809944332">Call 780 994 4332</a>
          </div>
        </div>
        <div className="hero-card">
          <img src={`${assetBase}/mandip-profile.jpg`} alt="Mandeep Singh" />
          <div>
            <span>Your local guide</span>
            <strong>Mandeep Singh</strong>
            <small>Royaltors Group · LPT Realty</small>
          </div>
        </div>
        <a className="scroll-cue" href="#services" aria-label="Scroll to services">Scroll <span>↓</span></a>
      </section>

      <section className="trust-strip" aria-label="Service highlights">
        <div><span>01</span><strong>Local perspective</strong><small>Edmonton &amp; area</small></div>
        <div><span>02</span><strong>Clear communication</strong><small>From first call to keys</small></div>
        <div><span>03</span><strong>Personal strategy</strong><small>Built around your goals</small></div>
      </section>

      <section className="services section" id="services">
        <div className="section-heading">
          <div>
            <p className="eyebrow dark"><span /> How I can help</p>
            <h2>Your move.<br /><em>Made clear.</em></h2>
          </div>
          <p>Real estate can feel complicated. My job is to make each decision easier to understand and every next step easier to take.</p>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-number">{service.number}</span>
              <div className="service-rule" />
              <h3>{service.title}</h3>
              <p>{service.copy}</p>
              <a href="#contact">{service.link} <span>↗</span></a>
            </article>
          ))}
        </div>
      </section>

      <section className="quote-section">
        <div
          className="quote-photo"
          role="img"
          aria-label="Edmonton River Valley and downtown skyline"
          style={{ backgroundImage: `linear-gradient(rgba(8,8,7,.06), rgba(8,8,7,.36)), url("${assetBase}/edmonton-river-valley.jpg")` }}
        />
        <div className="quote-panel">
          <span className="quote-mark">“</span>
          <blockquote>
            The right home is more than an address. It&apos;s the life you&apos;re ready to build.
          </blockquote>
          <p>Mandeep Singh</p>
          <small>Edmonton real estate professional</small>
        </div>
      </section>

      <section className="areas section" id="areas">
        <div className="areas-intro">
          <p className="eyebrow dark"><span /> Explore the region</p>
          <h2>Find your place<br /><em>around Edmonton.</em></h2>
          <p>From south Edmonton&apos;s newest communities to established neighbours outside the city, let&apos;s narrow the search around the way you want to live.</p>
          <a className="button button-dark" href="#contact">Tell me what you need <span>→</span></a>
        </div>

        <div className="community-list">
          {communities.map((community, index) => (
            <a href="#contact" className="community" key={community.name}>
              <span className="community-index">0{index + 1}</span>
              <span className="community-code">{community.code}</span>
              <span className="community-content">
                <strong>{community.name}</strong>
                <small>{community.note}</small>
              </span>
              <span className="community-arrow">↗</span>
            </a>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <div className="about-accent" />
        <div className="about-profile">
          <div className="portrait-frame">
            <img src={`${assetBase}/mandip-profile.jpg`} alt="Mandeep Singh, Edmonton real estate professional" />
            <span>MS</span>
          </div>
        </div>
        <div className="about-copy">
          <p className="eyebrow"><span /> Meet Mandeep</p>
          <h2>Guidance that feels<br /><em>human.</em></h2>
          <p className="about-lead">Your goals come first—not the transaction.</p>
          <p>Whether you&apos;re buying your first place, making room for a growing family, selling a property, or exploring an investment, you deserve straightforward advice and a responsive partner.</p>
          <p>I&apos;m here to listen carefully, explain the details, and help you move forward with confidence.</p>
          <div className="signature">Mandeep Singh</div>
          <a className="instagram-link" href="https://www.instagram.com/realtor_mandip/" target="_blank" rel="noreferrer">
            Follow @realtor_mandip <span>↗</span>
          </a>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-copy">
          <p className="eyebrow"><span /> Start a conversation</p>
          <h2>What does your<br />next move <em>look like?</em></h2>
          <p>Share a few details and I&apos;ll follow up to plan a no-pressure first conversation.</p>
          <div className="direct-contact">
            <a href="tel:+17809944332"><small>Call or text</small><strong>780 994 4332</strong></a>
            <a href="mailto:Homesbymand@gmail.com"><small>Email</small><strong>Homesbymand@gmail.com</strong></a>
          </div>
        </div>

        <form className="lead-form" onSubmit={submitLead}>
          <div className="field-row">
            <label>
              <span>Your name *</span>
              <input type="text" name="name" autoComplete="name" placeholder="First and last name" required />
            </label>
            <label>
              <span>Email or phone *</span>
              <input type="text" name="contact" placeholder="How should I reach you?" required />
            </label>
          </div>
          <div className="field-row">
            <label>
              <span>I&apos;m looking to *</span>
              <select name="goal" required defaultValue="">
                <option value="" disabled>Choose one</option>
                <option>Buy a home</option>
                <option>Sell a home</option>
                <option>Buy and sell</option>
                <option>Explore an investment</option>
                <option>Ask a real estate question</option>
              </select>
            </label>
            <label>
              <span>Approximate budget</span>
              <select name="budget" defaultValue="">
                <option value="">Select a range</option>
                <option>Under $350,000</option>
                <option>$350,000–$500,000</option>
                <option>$500,000–$700,000</option>
                <option>$700,000–$1,000,000</option>
                <option>$1,000,000+</option>
                <option>Not sure yet</option>
              </select>
            </label>
          </div>
          <label>
            <span>Preferred area</span>
            <input type="text" name="area" placeholder="Neighbourhood, city, or open to options" />
          </label>
          <label>
            <span>Anything else I should know?</span>
            <textarea name="notes" rows={3} placeholder="Timeline, must-haves, questions…" />
          </label>
          <button className="button button-gold form-button" type="submit">
            Send my request <span>→</span>
          </button>
          {sent && <p className="form-status" role="status">Your email app is opening with these details ready to send.</p>}
          <small className="privacy-note">By sending this form, you agree that Mandeep may contact you about your real estate inquiry. Your details will not be sold.</small>
        </form>
      </section>

      <footer>
        <div className="footer-brand">
          <span className="brand-mark"><span>MS</span></span>
          <div><strong>Mandeep Singh</strong><small>Edmonton Real Estate</small></div>
        </div>
        <div className="footer-links">
          <a href="#services">Services</a>
          <a href="#areas">Areas</a>
          <a href="#about">About</a>
          <a href="https://www.instagram.com/realtor_mandip/" target="_blank" rel="noreferrer">Instagram</a>
        </div>
        <div className="footer-legal">
          <p>Royaltors Group · LPT Realty</p>
          <p>Independently owned and operated. Information on this website is for general purposes only and is not legal, financial, or real estate advice.</p>
          <p className="draft-note">Brokerage name, licensed name, and required advertising disclosures must be approved by the brokerage before public launch.</p>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Mandeep Singh. All rights reserved.</span>
          <span>Edmonton, Alberta</span>
          <a href="https://commons.wikimedia.org/wiki/File:2008-06-19_North_Saskatchewan_River_3.jpg" target="_blank" rel="noreferrer">Edmonton photo: WinterE229</a>
        </div>
      </footer>
    </main>
  );
}
