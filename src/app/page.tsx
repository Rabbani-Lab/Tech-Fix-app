import { shop } from "@/data/shop";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4.25 10h11.5m-4.75-4.75L15.75 10 11 14.75" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <main>
      <header className="site-header shell">
        <a className="brand" href="#top" aria-label={`${shop.name} home`}>
          <span className="brand-mark" aria-hidden="true">T</span>
          <span>{shop.name}<small>DEVICE REPAIR</small></span>
        </a>
        <a className="header-link" href="#services">Our services <ArrowIcon /></a>
      </header>

      <section className="hero shell" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> {shop.location}</p>
          <h1 id="hero-title">Your tech,<br /><em>back on track.</em></h1>
          <p className="hero-intro">{shop.tagline} Phone and laptop repairs, right here in Deira.</p>
          <a className="button button-dark" href="#book">Book a repair <ArrowIcon /></a>
          <p className="hero-note">Phones &nbsp;·&nbsp; Laptops &nbsp;·&nbsp; Friendly help</p>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="visual-sun" />
          <div className="visual-label">GOOD AS<br />NEW</div>
          <div className="phone-shape">
            <div className="phone-camera" />
            <div className="phone-screen">
              <span className="screen-sparkle">✳</span>
              <span className="screen-line" />
              <span className="screen-line short" />
            </div>
            <span className="phone-button" />
          </div>
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <span className="visual-caption">CARE FOR YOUR EVERYDAY TECH</span>
        </div>
      </section>

      <section className="services-section" id="services" aria-labelledby="services-title">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">WHAT WE CAN HELP WITH</p>
              <h2 id="services-title">Small fixes.<br /><em>Big relief.</em></h2>
            </div>
            <p className="section-aside">From a cracked screen to a laptop that needs attention, bring your device to TechFix.</p>
          </div>
          <ul className="service-grid">
            {shop.services.map((service, index) => (
              <li className="service-card" key={service}>
                <span className="service-number">0{index + 1}</span>
                <h3>{service}</h3>
                <span className="service-arrow" aria-hidden="true"><ArrowIcon /></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="booking shell" id="book" aria-labelledby="booking-title">
        <div className="booking-mark" aria-hidden="true">T<span>✳</span></div>
        <div className="booking-copy">
          <p className="eyebrow">LET’S GET IT WORKING</p>
          <h2 id="booking-title">Ready when<br />your device is.</h2>
          <p>Visit us in {shop.location} to talk through your repair.</p>
        </div>
        <div className="booking-action">
          <span className="booking-status"><span className="status-dot" /> {shop.location}</span>
          <p>Phone and booking details coming soon.</p>
          {shop.phone ? <a className="button button-light" href={`tel:${shop.phone}`}>Book a repair <ArrowIcon /></a> : null}
        </div>
      </section>

      <section className="contact-section shell" id="contact" aria-labelledby="contact-title">
        <div className="contact-heading">
          <p className="eyebrow">COME SAY HELLO</p>
          <h2 id="contact-title">We’re here<br /><em>to help.</em></h2>
        </div>
        <div className="contact-details">
          <a className="contact-item contact-phone" href={`tel:${shop.phone}`}>
            <span>CALL US</span>
            <strong>{shop.phone}</strong>
          </a>
          <div className="contact-item">
            <span>FIND US</span>
            <strong>{shop.location}</strong>
          </div>
          <div className="contact-item">
            <span>OPENING HOURS</span>
            <strong>{shop.hours}</strong>
          </div>
          <a className="button button-whatsapp" href={`https://wa.me/${shop.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">
            Message us on WhatsApp <ArrowIcon />
          </a>
        </div>
      </section>

      <footer className="site-footer shell">
        <a className="brand footer-brand" href="#top"><span className="brand-mark" aria-hidden="true">T</span><span>{shop.name}<small>DEVICE REPAIR</small></span></a>
        <p>Phone & laptop repair in {shop.location}</p>
        <span>© {new Date().getFullYear()} {shop.name}</span>
      </footer>
    </main>
  );
}

