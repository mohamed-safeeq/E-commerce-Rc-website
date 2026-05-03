(function () {
  const { createElement: h, useRef, useState } = React;
  const root = ReactDOM.createRoot(document.getElementById("root"));
  const businessNumberDisplay = "9677171005";
  const businessNumberInternational = "919677171005";
  const samples = [
    ["Ivory Foil", "sample-ivory"],
    ["Blush Floral", "sample-blush"],
    ["Maroon Classic", "sample-maroon"],
    ["Pearl Embossed", "sample-pearl"],
    ["Sage Garden", "sample-sage"],
    ["Royal Navy", "sample-royal"]
  ];

  function WhatsAppIcon() {
    return h("svg", { viewBox: "0 0 32 32", "aria-hidden": "true", focusable: "false" },
      h("path", { d: "M16.03 4.1A11.74 11.74 0 0 0 6.05 22.02L4.8 27.3l5.42-1.23A11.75 11.75 0 1 0 16.03 4.1Zm0 2.16a9.58 9.58 0 0 1 8.17 14.58 9.58 9.58 0 0 1-12.95 3.09l-.38-.23-3.1.7.7-3.01-.25-.4A9.58 9.58 0 0 1 16.03 6.26Zm-4.02 4.8c-.21 0-.56.08-.86.42-.3.33-1.12 1.1-1.12 2.68 0 1.58 1.15 3.1 1.31 3.32.16.21 2.23 3.57 5.5 4.86 2.72 1.07 3.28.86 3.87.8.59-.05 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.14-.3-.22-.62-.38-.32-.16-1.9-.94-2.2-1.04-.3-.11-.51-.16-.72.16-.21.32-.83 1.04-1.02 1.26-.19.21-.37.24-.7.08-.32-.16-1.36-.5-2.6-1.6-.96-.86-1.6-1.92-1.8-2.24-.18-.32-.02-.5.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.62-.52-.54-.72-.55h-.6Z" })
    );
  }

  function App() {
    const [toast, setToast] = useState({ action: "WhatsApp", visible: false });
    const timerRef = useRef();

    function revealAndRedirect(action, source) {
      const isCall = action === "call";
      const label = isCall ? "Call" : "WhatsApp";
      const target = isCall
        ? `tel:${businessNumberDisplay}`
        : `https://wa.me/${businessNumberInternational}?text=${encodeURIComponent(`Hi Rose Cards, I would like to view wedding card designs. Source: ${source}`)}`;
      setToast({ action: label, visible: true });
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        window.location.href = target;
      }, 650);
    }

    function ContactButton(props) {
      return h("button", {
        className: props.className,
        type: "button",
        "aria-label": props.ariaLabel,
        onClick: () => revealAndRedirect(props.action, props.source)
      }, props.children);
    }

    return h(React.Fragment, null,
      h("header", { className: "site-header", "aria-label": "Primary" },
        h("a", { className: "brand", href: "#top", "aria-label": "Rose Cards home" }, h("span", { className: "brand-mark" }, "R"), h("span", null, "Rose Cards")),
        h("nav", { className: "nav-links", "aria-label": "Site" },
          h("a", { href: "#collections" }, "Collections"),
          h("a", { href: "#studio" }, "Studio"),
          h(ContactButton, { action: "whatsapp", source: "Header contact", className: "whatsapp-pill nav-contact" }, h("span", { className: "wa-icon" }, h(WhatsAppIcon)), h("span", null, "WhatsApp"))
        )
      ),
      h("main", { id: "top" },
        h("section", { className: "hero", "aria-labelledby": "hero-title" },
          h("div", { className: "hero-copy" },
            h("p", { className: "eyebrow" }, "Wedding Invitations & Ceremonial Cards"),
            h("h1", { id: "hero-title" }, "Rose Cards"),
            h("p", { className: "hero-text" }, "Premium wedding card designs presented with refined finishes, ornamental detail, and a graceful first impression for every celebration."),
            h("div", { className: "hero-actions", "aria-label": "Contact options" },
              h(ContactButton, { action: "whatsapp", source: "Hero WhatsApp", className: "primary-action whatsapp-action" }, h("span", { className: "wa-icon" }, h(WhatsAppIcon)), h("span", null, "View on WhatsApp")),
              h(ContactButton, { action: "call", source: "Hero call", className: "secondary-action" }, "Call Us")
            )
          ),
          h("div", { className: "hero-stage", "aria-hidden": "true" },
            h("div", { className: "invite invite-main" }, h("span", { className: "invite-crest" }, "RC"), h("span", { className: "invite-line" }), h("span", { className: "invite-title" }, "Wedding"), h("span", { className: "invite-script" }, "Invitation"), h("span", { className: "invite-detail" }), h("span", { className: "invite-detail short" })),
            h("div", { className: "invite invite-back" }),
            h("div", { className: "seal" }, "Rose Cards")
          )
        ),
        h("section", { className: "marquee-strip", "aria-label": "Featured finishes" }, ["Foil Finish", "Embossed Detail", "Classic Inserts", "Luxury Covers", "Traditional Motifs"].map((item) => h("span", { key: item }, item))),
        h("section", { id: "collections", className: "collections", "aria-labelledby": "collections-title" },
          h("div", { className: "section-heading" }, h("p", { className: "eyebrow" }, "Design Showcase"), h("h2", { id: "collections-title" }, "Wedding Card Samples")),
          h("div", { className: "product-grid" }, samples.map(([label, className], index) =>
            h(ContactButton, { key: label, action: "whatsapp", source: `${label} card`, className: "product-card", ariaLabel: `Open ${label} on WhatsApp` },
              h("span", { className: `sample-card ${className}` }, index % 3 === 0 && h("span", { className: "motif top" }), index % 3 === 1 && h("span", { className: "corner-bloom" }), index % 3 === 2 && h("span", { className: "sample-border" }), h("span", { className: "sample-monogram" }, "R"), h("span", { className: "sample-rule" }), h("span", { className: "sample-name" }, `Design 0${index + 1}`), h("span", { className: "sample-lines" })),
              h("span", { className: "product-label" }, label)
            )
          ))
        ),
        h("section", { id: "studio", className: "studio" },
          h("div", { className: "studio-visual", "aria-hidden": "true" }, h("div", { className: "stack-card one" }), h("div", { className: "stack-card two" }), h("div", { className: "stack-card three" })),
          h("div", { className: "studio-copy" }, h("p", { className: "eyebrow" }, "Designed For Memorable Beginnings"), h("h2", null, "Elegant presentation for every wedding story."), h("p", null, "Explore the visual collection, choose the style that fits your celebration, and connect directly with Rose Cards for the next step."), h(ContactButton, { action: "call", source: "Studio call", className: "secondary-action" }, "Call Us"))
        )
      ),
      h("aside", { className: "floating-contact", "aria-label": "Quick contact" },
        h(ContactButton, { action: "whatsapp", source: "Floating WhatsApp", className: "float-button whatsapp-float", ariaLabel: "Contact Rose Cards on WhatsApp" }, h(WhatsAppIcon)),
        h(ContactButton, { action: "call", source: "Floating call", className: "float-button", ariaLabel: "Call Rose Cards" }, "Call")
      ),
      h("div", { className: `contact-toast ${toast.visible ? "is-visible" : ""}`, role: "status", "aria-live": "polite", "aria-hidden": !toast.visible },
        h("span", { className: "toast-label" }, "Connecting via"),
        h("strong", { className: "toast-action" }, toast.action),
        h("span", { className: "toast-number" }, businessNumberDisplay)
      ),
      h("footer", { className: "site-footer" }, h("span", null, "Rose Cards"), h(ContactButton, { action: "whatsapp", source: "Footer contact", className: "footer-contact whatsapp-pill" }, h("span", { className: "wa-icon" }, h(WhatsAppIcon)), h("span", null, "Contact on WhatsApp")))
    );
  }

  root.render(h(App));
})();
