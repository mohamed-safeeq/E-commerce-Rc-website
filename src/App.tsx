import { useRef, useState } from "react";
import "../styles.css";
import roseCardsLogo from "./assets/rose-cards-logo.png";

type ContactAction = "whatsapp" | "call";

type ContactButtonProps = {
  action: ContactAction;
  source: string;
  className: string;
  children: React.ReactNode;
  ariaLabel?: string;
};

const businessNumberDisplay = "9677171005";
const businessNumberInternational = "919677171005";
const googleMapsUrl = "https://maps.app.goo.gl/Z1qoxB8Hb5P7BBSE9";

const samples = [
  { label: "Ivory Foil", className: "sample-ivory", layout: "crest" },
  { label: "Floral Pink", className: "sample-blush", layout: "floral" },
  { label: "Maroon Classic", className: "sample-maroon", layout: "border" },
  { label: "Pearl Embossed", className: "sample-pearl", layout: "arch" },
  { label: "Emerald Sleeve", className: "sample-emerald", layout: "sleeve" },
  { label: "Royal Navy", className: "sample-royal", layout: "border" },
  { label: "Gold Mandap", className: "sample-gold", layout: "mandap" },
  { label: "Aqua Teal", className: "sample-Aqua", layout: "Aqua" },
  { label: "Midnight Foil", className: "sample-midnight", layout: "gate" }
] as const;

function RoseLogo() {
  return <img src={roseCardsLogo} alt="" />;
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M16.03 4.1A11.74 11.74 0 0 0 6.05 22.02L4.8 27.3l5.42-1.23A11.75 11.75 0 1 0 16.03 4.1Zm0 2.16a9.58 9.58 0 0 1 8.17 14.58 9.58 9.58 0 0 1-12.95 3.09l-.38-.23-3.1.7.7-3.01-.25-.4A9.58 9.58 0 0 1 16.03 6.26Zm-4.02 4.8c-.21 0-.56.08-.86.42-.3.33-1.12 1.1-1.12 2.68 0 1.58 1.15 3.1 1.31 3.32.16.21 2.23 3.57 5.5 4.86 2.72 1.07 3.28.86 3.87.8.59-.05 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.14-.3-.22-.62-.38-.32-.16-1.9-.94-2.2-1.04-.3-.11-.51-.16-.72.16-.21.32-.83 1.04-1.02 1.26-.19.21-.37.24-.7.08-.32-.16-1.36-.5-2.6-1.6-.96-.86-1.6-1.92-1.8-2.24-.18-.32-.02-.5.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.62-.52-.54-.72-.55h-.6Z" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="#4285f4" d="M12 2.2a7.8 7.8 0 0 0-7.8 7.8c0 5.6 7.8 12 7.8 12l3.6-5.2c.6-.9 1.3-1.8 2-2.8a7.7 7.7 0 0 0 2.2-5.4A7.8 7.8 0 0 0 12 2.2Z" />
      <path fill="#34a853" d="M4.2 10c0 5.6 7.8 12 7.8 12l3.6-5.2-5.1-6.1-5.8-3.4c-.3.8-.5 1.7-.5 2.7Z" />
      <path fill="#fbbc04" d="M12 2.2a7.8 7.8 0 0 0-7.3 5.1l5.8 3.4 5.1-5.1A7.8 7.8 0 0 0 12 2.2Z" />
      <path fill="#ea4335" d="M15.6 5.6 10.5 10.7l5.1 6.1c.6-.9 1.3-1.8 2-2.8a7.7 7.7 0 0 0 2.2-5.4c0-1.1-.2-2.1-.6-3h-3.6Z" />
      <circle cx="12" cy="10" r="2.7" fill="#fff" />
    </svg>
  );
}

function App() {
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState("Hi Rose Cards, I would like to view wedding card designs.");
  const timerRef = useRef<number | undefined>(undefined);

  function revealAndRedirect(action: ContactAction, source: string, customMessage?: string) {
    const isCall = action === "call";
    const message = customMessage?.trim() || `Hi Rose Cards, I would like to view wedding card designs. Source: ${source}`;
    const target = isCall
      ? `tel:${businessNumberDisplay}`
      : `https://wa.me/${businessNumberInternational}?text=${encodeURIComponent(message)}`;

    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      window.location.href = target;
    }, isCall ? 80 : 180);
  }

  function ContactButton({ action, source, className, children, ariaLabel }: ContactButtonProps) {
    return (
      <button className={className} type="button" aria-label={ariaLabel} onClick={() => revealAndRedirect(action, source)}>
        {children}
      </button>
    );
  }

  function sendChatMessage() {
    revealAndRedirect("whatsapp", "Chat reply", chatMessage);
  }

  return (
    <>
      <header className="site-header" aria-label="Primary">
        <a className="brand" href="#top" aria-label="Rose Cards home">
          <span className="brand-mark"><RoseLogo /></span>
          <span className="brand-text">Rose Cards</span>
        </a>
        <nav className="nav-links" aria-label="Site">
          <a href="#collections">Collections</a>
          <a href="#location">Location</a>
          <a href="#studio">Studio</a>
          <ContactButton action="whatsapp" source="Header contact" className="whatsapp-pill nav-contact">
            <span className="wa-icon"><WhatsAppIcon /></span>
            <span>WhatsApp</span>
          </ContactButton>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Wedding Invitations & Ceremonial Cards</p>
            <h1 id="hero-title">Rose Cards</h1>
            <p className="hero-text">Beautiful wedding cards with elegant finishes, made to give your celebration a special first impression.</p>
            <p className="owner-signature">Curated by <strong>K Sulthan Syed Ibrahim</strong></p>
            <div className="hero-actions" aria-label="Contact options">
              <ContactButton action="whatsapp" source="Hero WhatsApp" className="primary-action whatsapp-action">
                <span className="wa-icon"><WhatsAppIcon /></span>
                <span>View on WhatsApp</span>
              </ContactButton>
              <ContactButton action="call" source="Hero call" className="secondary-action">Call Us</ContactButton>
            </div>
          </div>

          <div className="hero-stage" aria-hidden="true">
            <div className="invite invite-main">
              <span className="invite-crest">RC</span>
              <span className="invite-line"></span>
              <span className="invite-title">Wedding</span>
              <span className="invite-script">Invitation</span>
              <span className="invite-detail"></span>
              <span className="invite-detail short"></span>
            </div>
            <div className="invite invite-back"></div>
            <div className="seal">Rose Cards</div>
          </div>
        </section>

        <section className="marquee-strip" aria-label="Featured finishes">
          <span>Wedding Invitations</span>
          <span>Reception Cards</span>
          <span>Birthday Cards</span>
          <span>Custom Designs</span>
          <span>Premium Printing</span>
          <span>Wedding Bags</span>
        </section>

        <section id="collections" className="collections" aria-labelledby="collections-title">
          <div className="section-heading">
            <p className="eyebrow">Design Showcase</p>
            <h2 id="collections-title">Wedding Card Samples</h2>
          </div>

          <div className="product-grid">
            {samples.map(({ label, className, layout }, index) => (
              <ContactButton key={label} action="whatsapp" source={`${label} card`} className="product-card" ariaLabel={`Open ${label} on WhatsApp`}>
                <span className={`sample-card ${className} layout-${layout}`}>
                  <span className="foil-shine"></span>
                  {(layout === "crest" || layout === "arch") && <span className="motif top"></span>}
                  {(layout === "floral" || layout === "mandap") && <span className="corner-bloom"></span>}
                  {(layout === "border" || layout === "gate") && <span className="sample-border"></span>}
                  {layout === "arch" && <span className="sample-arch"></span>}
                  {layout === "sleeve" && <span className="sample-sleeve"></span>}
                  {layout === "gate" && <><span className="gate-panel left"></span><span className="gate-panel right"></span></>}
                  {layout === "mandap" && <span className="mandap-frame"></span>}
                  <span className="design-overlay">{label}</span>
                  <span className="sample-monogram">R</span>
                  <span className="sample-rule"></span>
                  <span className="sample-name">Design 0{index + 1}</span>
                  <span className="sample-lines"></span>
                </span>
                <span className="product-label">{label}</span>
              </ContactButton>
            ))}
          </div>
        </section>

        <section id="location" className="location-section" aria-labelledby="location-title">
          <div className="location-copy">
            <p className="eyebrow">Visit Our Store</p>
            <h2 id="location-title">Find Rose Cards in Chennai.</h2>
            <address>Rose cards, No: 26, Wavoo complex Anderson Street, Parrys, George Town, Chennai, Tamil Nadu</address>
          </div>
          <a className="map-link" href={googleMapsUrl} target="_blank" rel="noopener noreferrer" aria-label="Open Rose Cards location in Google Maps">
            <span className="map-icon"><MapPinIcon /></span>
            <span>
              <strong>Open in Google Maps</strong>
              <small>Directions to Rose Cards</small>
            </span>
          </a>
        </section>

        <section id="studio" className="studio">
          <div className="studio-visual" aria-hidden="true">
            <div className="stack-card one"></div>
            <div className="stack-card two"></div>
            <div className="stack-card three"></div>
          </div>
          <div className="studio-copy">
            <p className="eyebrow">Designed For Memorable Beginnings</p>
            <h2>Elegant presentation for every wedding story.</h2>
            <p>Explore the visual collection, choose the style that fits your celebration, and connect directly with Rose Cards for the next step.</p>
            <ContactButton action="call" source="Studio call" className="secondary-action">Call Us</ContactButton>
          </div>
        </section>
      </main>

      <aside className="floating-contact" aria-label="Quick contact">
        <div className={`chat-widget ${chatOpen ? "is-open" : ""}`}>
          <div className="chat-panel" aria-hidden={!chatOpen}>
            <div className="chat-panel-head">
              <span className="chat-avatar"><RoseLogo /></span>
              <span>
                <strong>Rose Cards</strong>
                <small>Typically replies on WhatsApp</small>
              </span>
            </div>
            <div className="chat-bubble">Hi, welcome to Rose Cards. Tap below to view wedding card designs on WhatsApp.</div>
            <div className="quick-replies" aria-label="Quick replies">
              {["Send latest designs", "Show wedding samples", "Call me back"].map((reply) => (
                <button key={reply} type="button" onClick={() => setChatMessage(reply)}>
                  {reply}
                </button>
              ))}
            </div>
            <label className="chat-input-label" htmlFor="rose-chat-message">Your reply</label>
            <div className="chat-input-row">
              <input
                id="rose-chat-message"
                value={chatMessage}
                onChange={(event) => setChatMessage(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    sendChatMessage();
                  }
                }}
                placeholder="Type your message"
              />
              <button type="button" onClick={sendChatMessage} aria-label="Send message on WhatsApp">Send</button>
            </div>
            <div className="chat-actions">
              <button className="chat-whatsapp" type="button" onClick={sendChatMessage}>
                <span className="wa-icon"><WhatsAppIcon /></span>
                <span>Start WhatsApp Chat</span>
              </button>
              <ContactButton action="call" source="Chat widget call" className="chat-call">Call Us</ContactButton>
            </div>
          </div>
          <button className="chat-launcher" type="button" aria-label="Open Rose Cards WhatsApp chat" onClick={() => setChatOpen((value) => !value)}>
            {chatOpen ? "×" : <WhatsAppIcon />}
          </button>
        </div>
      </aside>

      <footer className="site-footer">
        <span>Rose Cards</span>
        <ContactButton action="whatsapp" source="Footer contact" className="footer-contact whatsapp-pill">
          <span className="wa-icon"><WhatsAppIcon /></span>
          <span>Contact on WhatsApp</span>
        </ContactButton>
      </footer>
    </>
  );
}

export default App;
