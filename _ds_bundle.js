/* @ds-bundle: {"format":3,"namespace":"WHATTHEFUMEDESIGNV1_f4d113","components":[{"name":"ProductCard","sourcePath":"components/commerce/ProductCard.jsx"},{"name":"ScentNote","sourcePath":"components/commerce/ScentNote.jsx"},{"name":"ScentPyramid","sourcePath":"components/commerce/ScentNote.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Marquee","sourcePath":"components/editorial/Marquee.jsx"},{"name":"QuoteHero","sourcePath":"components/editorial/QuoteHero.jsx"},{"name":"StoryBlock","sourcePath":"components/editorial/StoryBlock.jsx"},{"name":"Navbar","sourcePath":"components/navigation/Navbar.jsx"}],"sourceHashes":{"components/commerce/ProductCard.jsx":"3f02f45074ae","components/commerce/ScentNote.jsx":"45079780b86e","components/core/Button.jsx":"a4ade3c1c34c","components/core/Card.jsx":"13e4403076d7","components/core/Eyebrow.jsx":"ec545830c45b","components/core/Input.jsx":"4d2bb154a8fb","components/core/Tag.jsx":"753143b76f04","components/editorial/Marquee.jsx":"cd95be0d30b3","components/editorial/QuoteHero.jsx":"405989ff40d4","components/editorial/StoryBlock.jsx":"391027f83119","components/navigation/Navbar.jsx":"3db5b7dd9be8","ui_kits/storefront/screens.jsx":"bfee8d3485a6"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.WHATTHEFUMEDESIGNV1_f4d113 = window.WHATTHEFUMEDESIGNV1_f4d113 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/commerce/ScentNote.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WHAT THE FUME — ScentNote & ScentPyramid
 * A row in the olfactory pyramid: tier (TOP/HEART/BASE) + note name.
 */
function ScentNote({
  tier,
  name,
  className = "",
  ...props
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `wtf-note ${className}`.trim()
  }, props), /*#__PURE__*/React.createElement("span", {
    className: "wtf-note__tier"
  }, tier), /*#__PURE__*/React.createElement("span", {
    className: "wtf-note__name"
  }, name));
}

/** Convenience wrapper around an array of { tier, name } notes. */
function ScentPyramid({
  notes = [],
  className = ""
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      width: "100%"
    }
  }, notes.map((n, i) => /*#__PURE__*/React.createElement(ScentNote, {
    key: i,
    tier: n.tier,
    name: n.name
  })));
}
Object.assign(__ds_scope, { ScentNote, ScentPyramid });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/commerce/ScentNote.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WHAT THE FUME — Button
 * variants: primary (ink) · wine (signature oxblood) · outline · ghost
 * sizes: sm · md · lg
 */
function Button({
  as: Tag = "button",
  variant = "primary",
  size = "md",
  block = false,
  className = "",
  children,
  ...props
}) {
  const cls = ["wtf-btn", `wtf-btn--${variant}`, size !== "md" && `wtf-btn--${size}`, block && "wtf-btn--block", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls
  }, props), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WHAT THE FUME — Card
 * Neutral surface container. `hover` lifts it on pointer.
 */
function Card({
  hover = false,
  as: Tag = "div",
  className = "",
  children,
  ...props
}) {
  const cls = ["wtf-card", hover && "wtf-card--hover", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls
  }, props), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WHAT THE FUME — Eyebrow / Overline
 * Mono, widest tracking, uppercase. The quiet label above a headline.
 */
function Eyebrow({
  as: Tag = "p",
  className = "",
  children,
  ...props
}) {
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: `wtf-overline ${className}`.trim()
  }, props), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WHAT THE FUME — Input field with a mono uppercase label.
 */
function Input({
  label,
  id,
  invalid = false,
  hint,
  className = "",
  ...props
}) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);
  const cls = ["wtf-input", invalid && "wtf-input--invalid", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("div", {
    className: "wtf-field"
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    className: "wtf-label"
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    "aria-invalid": invalid || undefined,
    className: cls
  }, props)), hint && /*#__PURE__*/React.createElement("p", {
    className: `wtf-hint${invalid ? " wtf-hint--invalid" : ""}`
  }, hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WHAT THE FUME — Tag / Badge
 * The brand's "situational label" voice: mono, uppercase, optionally bracketed.
 * tone: default · solid · wine
 */
function Tag({
  tone = "default",
  bracket = false,
  dot,
  className = "",
  children,
  ...props
}) {
  const cls = ["wtf-tag", tone !== "default" && `wtf-tag--${tone}`, bracket && "wtf-tag--bracket", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, props), dot && /*#__PURE__*/React.createElement("span", {
    className: `wtf-dot${dot !== true ? ` wtf-dot--${dot}` : ""}`
  }), children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/commerce/ProductCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WHAT THE FUME — ProductCard
 * The brand signature: a scene-name in quotes, a type label, notes, price.
 */
function ProductCard({
  scene,
  type,
  notes,
  price,
  currency = "KRW",
  rank,
  image,
  className = "",
  ...props
}) {
  return /*#__PURE__*/React.createElement("article", _extends({
    className: `wtf-product ${className}`.trim()
  }, props), /*#__PURE__*/React.createElement("div", {
    className: "wtf-product__media"
  }, rank && /*#__PURE__*/React.createElement("div", {
    className: "wtf-product__rank"
  }, /*#__PURE__*/React.createElement(__ds_scope.Tag, {
    tone: "solid"
  }, rank)), image ? /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: scene
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--wtf-font-display)",
      fontSize: "var(--wtf-text-6xl)",
      color: "var(--wtf-smoke-300)",
      userSelect: "none"
    }
  }, "WTF")), /*#__PURE__*/React.createElement("div", {
    className: "wtf-product__body"
  }, type && /*#__PURE__*/React.createElement("p", {
    className: "wtf-product__type"
  }, type), /*#__PURE__*/React.createElement("h3", {
    className: "wtf-product__name"
  }, "\u201C", scene, "\u201D"), notes && /*#__PURE__*/React.createElement("p", {
    className: "wtf-product__notes"
  }, notes), /*#__PURE__*/React.createElement("div", {
    className: "wtf-product__foot"
  }, /*#__PURE__*/React.createElement("p", {
    className: "wtf-product__price"
  }, price, " ", /*#__PURE__*/React.createElement("small", null, currency)))));
}
Object.assign(__ds_scope, { ProductCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/commerce/ProductCard.jsx", error: String((e && e.message) || e) }); }

// components/editorial/Marquee.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WHAT THE FUME — Marquee
 * The drifting "FEEL IT? FUME IT." band. Repeats its items twice for a
 * seamless loop. Give it a wine/ink ground for the campaign look.
 */
function Marquee({
  items = ["FEEL IT?", "FUME IT."],
  className = "",
  ...props
}) {
  const doubled = [...items, ...items];
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `wtf-marquee ${className}`.trim()
  }, props), /*#__PURE__*/React.createElement("div", {
    className: "wtf-marquee__track"
  }, doubled.map((it, i) => /*#__PURE__*/React.createElement("span", {
    key: i
  }, it))));
}
Object.assign(__ds_scope, { Marquee });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/Marquee.jsx", error: String((e && e.message) || e) }); }

// components/editorial/QuoteHero.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WHAT THE FUME — QuoteHero
 * Detail-page hero motif: an oversized serif quotation mark over a centered
 * scene name + optional copy/image. tone: paper · wine.
 */
const TONE_STYLE = {
  paper: {
    background: "var(--wtf-bg)",
    color: "var(--wtf-text)"
  },
  wine: {
    background: "var(--wtf-bg-wine)",
    color: "var(--wtf-text-on-wine)"
  }
};
function QuoteHero({
  scene,
  copy,
  image,
  tone = "paper",
  className = "",
  ...props
}) {
  const markCream = tone === "wine";
  return /*#__PURE__*/React.createElement("section", _extends({
    className: className,
    style: {
      position: "relative",
      overflow: "hidden",
      ...(TONE_STYLE[tone] || TONE_STYLE.paper)
    }
  }, props), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--wtf-container)",
      margin: "0 auto",
      padding: "var(--wtf-space-24) var(--wtf-gutter)",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: `wtf-quote-mark${markCream ? " wtf-quote-mark--cream" : ""}`,
    "aria-hidden": "true"
  }, "\u201C"), scene && /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--wtf-font-mono)",
      fontSize: "var(--wtf-text-2xl)",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "var(--wtf-tracking-wide)",
      color: "inherit"
    }
  }, "\u201C", scene, "\u201D"), copy && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "var(--wtf-space-6) auto 0",
      maxWidth: "var(--wtf-container-narrow)",
      fontSize: "var(--wtf-text-lg)",
      lineHeight: "var(--wtf-leading-relaxed)"
    }
  }, copy), image && /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: scene || "",
    style: {
      margin: "var(--wtf-space-10) auto 0",
      width: "100%",
      maxWidth: "var(--wtf-container-narrow)",
      objectFit: "cover"
    }
  })));
}
Object.assign(__ds_scope, { QuoteHero });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/QuoteHero.jsx", error: String((e && e.message) || e) }); }

// components/editorial/StoryBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WHAT THE FUME — StoryBlock
 * Editorial quote moment. The brand speaks in short, precise lines.
 */
function StoryBlock({
  eyebrow,
  quote,
  attribution,
  tone = "default",
  className = "",
  ...props
}) {
  return /*#__PURE__*/React.createElement("figure", _extends({
    className: className,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--wtf-space-5)"
    }
  }, props), eyebrow && /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, null, eyebrow), /*#__PURE__*/React.createElement("blockquote", {
    className: `wtf-quote${tone === "wine" ? " wtf-quote--wine" : ""}`,
    style: {
      maxWidth: "none"
    }
  }, quote), attribution && /*#__PURE__*/React.createElement("figcaption", {
    className: "wtf-overline"
  }, attribution));
}
Object.assign(__ds_scope, { StoryBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/StoryBlock.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Navbar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WHAT THE FUME — Navbar
 * Lowercase wordmark + mono nav links. Minimal, editorial.
 */
function Navbar({
  brand = "whatthefume",
  links = [],
  cta,
  className = "",
  ...props
}) {
  return /*#__PURE__*/React.createElement("nav", _extends({
    className: `wtf-nav ${className}`.trim()
  }, props), /*#__PURE__*/React.createElement("a", {
    href: "#",
    className: "wtf-nav__brand"
  }, brand), /*#__PURE__*/React.createElement("ul", {
    className: "wtf-nav__links"
  }, links.map((l, i) => /*#__PURE__*/React.createElement("li", {
    key: i
  }, /*#__PURE__*/React.createElement("a", {
    href: l.href || "#",
    className: "wtf-nav__link"
  }, l.label)))), cta);
}
Object.assign(__ds_scope, { Navbar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Navbar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storefront/screens.jsx
try { (() => {
/* WHAT THE FUME — Storefront UI kit · screen sections
   Composes the design-system components (window namespace) + brand imagery.
   Exports screens to window for index.html to mount. */
const DS = window.WHATTHEFUMEDESIGNV1_f4d113;
const {
  Navbar,
  Button,
  Tag,
  ProductCard,
  ScentPyramid,
  StoryBlock,
  QuoteHero,
  Marquee,
  Eyebrow,
  Card,
  Input
} = DS;
const IMG = "../../assets/reference/";
const PRODUCTS = [{
  id: "dnd",
  scene: "DO NOT DISTURB",
  type: "EXTRAIT DE PARFUM · 50ML",
  notes: "Smoked oud · leather · warm amber",
  price: "84,000",
  rank: "BEST 01",
  image: IMG + "ref-product-02.jpg"
}, {
  id: "muse",
  scene: "BE MY MUSE",
  type: "EXTRAIT DE PARFUM · 50ML",
  notes: "Rose · saffron · fig · musk",
  price: "84,000",
  rank: "BEST 02",
  image: IMG + "ref-product-01.jpg"
}, {
  id: "crush",
  scene: "EVERYONE'S CRUSH",
  type: "EXTRAIT DE PARFUM · 50ML",
  notes: "Peach · neroli · white musk",
  price: "84,000",
  image: IMG + "ref-ig-03.jpg"
}, {
  id: "exwed",
  scene: "EX'S WEDDING INVITE",
  type: "EXTRAIT DE PARFUM · 50ML",
  notes: "Red rose · powder · cold silk",
  price: "84,000",
  image: IMG + "ref-detail-hero.jpg"
}, {
  id: "first",
  scene: "FIRST DATE PREP",
  type: "REED DIFFUSER · 200ML",
  notes: "Bergamot · peach · clean cotton",
  price: "54,000"
}, {
  id: "guests",
  scene: "GUESTS ARE COMING",
  type: "REED DIFFUSER · 200ML",
  notes: "Fig leaf · truffle · dry cedar",
  price: "54,000",
  image: IMG + "ref-ig-01.jpg"
}];
const NAV_LINKS = [{
  label: "Shop"
}, {
  label: "Scenes"
}, {
  label: "Story"
}, {
  label: "Stores"
}];
function Header({
  cartCount,
  onCart,
  onHome
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: "sticky",
      top: 0,
      zIndex: 100,
      background: "var(--wtf-bg-wine-deep)",
      borderBottom: "1px solid rgba(255,255,255,0.14)"
    },
    className: "wtf-dark"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wtf-container",
    style: {
      paddingBlock: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wtf-nav",
    style: {
      height: "4rem"
    }
  }, /*#__PURE__*/React.createElement("a", {
    onClick: onHome,
    style: {
      cursor: "pointer",
      fontFamily: "var(--wtf-font-display)",
      fontWeight: 600,
      fontSize: 20,
      letterSpacing: ".02em",
      color: "var(--wtf-text-on-wine)"
    }
  }, "WHAT ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      verticalAlign: "middle",
      opacity: .8
    }
  }, "THE"), " FUME"), /*#__PURE__*/React.createElement("ul", {
    className: "wtf-nav__links",
    style: {
      margin: 0
    }
  }, NAV_LINKS.map((l, i) => /*#__PURE__*/React.createElement("li", {
    key: i
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => e.preventDefault(),
    className: "wtf-nav__link",
    style: {
      color: "rgba(255,255,255,0.72)"
    }
  }, l.label)))), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    size: "sm",
    onClick: onCart,
    style: {
      borderColor: "rgba(255,255,255,0.5)",
      color: "#ffffff"
    }
  }, "Cart \xB7 ", cartCount))), /*#__PURE__*/React.createElement("div", {
    className: "wtf-on-wine",
    style: {
      background: "var(--wtf-bg-wine)"
    }
  }, /*#__PURE__*/React.createElement(Marquee, {
    items: ["FEEL IT?", "FUME IT.", "FEEL IT?", "FUME IT.", "FEEL IT?", "FUME IT."]
  })));
}
function Home({
  onOpenProduct,
  onAdd
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    className: "wtf-grain",
    style: {
      position: "relative",
      background: "var(--wtf-bg-wine-deep)",
      color: "var(--wtf-text-on-wine)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wtf-container",
    style: {
      paddingBlock: "var(--wtf-space-24)",
      display: "grid",
      gridTemplateColumns: "1.1fr 0.9fr",
      gap: "var(--wtf-space-12)",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "wtf-overline",
    style: {
      color: "rgba(255,255,255,0.7)"
    }
  }, "\uAC10\uC815\uC758 \uC0C8\uB85C\uC6B4 \uC5B8\uC5B4 \xB7 A New Language of Emotion"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--wtf-font-display)",
      fontWeight: 300,
      fontSize: "clamp(3rem,6vw,5.5rem)",
      lineHeight: 1.02,
      letterSpacing: "-.02em",
      color: "var(--wtf-text-on-wine)",
      margin: "var(--wtf-space-5) 0"
    }
  }, "Don\u2019t say it.", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("em", {
    style: {
      fontStyle: "italic",
      color: "#ffffff"
    }
  }, "Spray it.")), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: "42ch",
      color: "rgba(255,255,255,0.85)",
      fontSize: "var(--wtf-text-lg)"
    }
  }, "\uC6B0\uB9AC\uB294 \uC88B\uC740 \uB0C4\uC0C8\uBCF4\uB2E4 ", /*#__PURE__*/React.createElement("strong", null, "\uC815\uD655\uD55C \uC0C1\uD669"), "\uC744 \uB9CC\uB4ED\uB2C8\uB2E4. \uB9D0\uB85C \uAEBC\uB0B4\uB294 \uC21C\uAC04 \uD750\uB824\uC9C0\uB294 \uAC10\uC815\uC744, \uD5A5\uC73C\uB85C \uB0A8\uAE41\uB2C8\uB2E4."), /*#__PURE__*/React.createElement("div", {
    className: "wtf-cluster",
    style: {
      marginTop: "var(--wtf-space-8)"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "wine",
    size: "lg",
    onClick: () => onOpenProduct(PRODUCTS[0])
  }, "Feel it \u2192"), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    size: "lg",
    style: {
      borderColor: "rgba(255,255,255,0.5)",
      color: "#ffffff"
    }
  }, "Explore scenes"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: -70,
      left: -20,
      fontFamily: "var(--wtf-font-display)",
      fontWeight: 300,
      fontSize: 220,
      lineHeight: .5,
      color: "var(--wtf-wine-500)",
      opacity: .5
    }
  }, "\u201C"), /*#__PURE__*/React.createElement("img", {
    src: IMG + "ref-product-01.jpg",
    alt: "WHAT THE FUME bottle",
    style: {
      width: "100%",
      borderRadius: "var(--wtf-radius-md)",
      boxShadow: "var(--wtf-shadow-xl)"
    }
  })))), /*#__PURE__*/React.createElement("section", {
    className: "wtf-section",
    style: {
      background: "var(--wtf-bg)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wtf-container"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-end",
      marginBottom: "var(--wtf-space-8)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "The lineup"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "6px 0 0"
    }
  }, "Situations, bottled.")), /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => e.preventDefault(),
    className: "wtf-nav__link"
  }, "View all \u2192")), /*#__PURE__*/React.createElement("div", {
    className: "wtf-grid wtf-grid--3"
  }, PRODUCTS.slice(0, 6).map(p => /*#__PURE__*/React.createElement("div", {
    key: p.id,
    onClick: () => onOpenProduct(p),
    style: {
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement(ProductCard, p)))))), /*#__PURE__*/React.createElement("section", {
    className: "wtf-grain",
    style: {
      background: "var(--wtf-bg-wine)",
      color: "var(--wtf-text-on-wine)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wtf-container",
    style: {
      paddingBlock: "var(--wtf-space-32)",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "wtf-quote-mark wtf-quote-mark--cream"
  }, "\u201C"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--wtf-font-display)",
      fontWeight: 300,
      fontSize: "clamp(2rem,4vw,3.25rem)",
      lineHeight: 1.25,
      maxWidth: "20ch",
      margin: "0 auto",
      color: "var(--wtf-text-on-wine)"
    }
  }, "\uB9D0\uD558\uC9C0 \uC54A\uC544\uB3C4 \uC54C\uC544\uBD10\uC92C\uC73C\uBA74 \uD558\uB294 \uB0A0\uC744 \uC704\uD574."), /*#__PURE__*/React.createElement("p", {
    className: "wtf-overline",
    style: {
      color: "rgba(255,255,255,0.7)",
      marginTop: "var(--wtf-space-8)"
    }
  }, "WHAT THE FUME \xB7 BRAND STORY"))), /*#__PURE__*/React.createElement("section", {
    className: "wtf-section",
    style: {
      background: "var(--wtf-bg-sunken)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wtf-container",
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "var(--wtf-space-6)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      borderRadius: "var(--wtf-radius-md)",
      overflow: "hidden",
      aspectRatio: "1/1"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IMG + "ref-ig-01.jpg",
    alt: "Guests are coming",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 20,
      bottom: 18
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    tone: "solid"
  }, "\u201CGUESTS ARE COMING\u201D"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      borderRadius: "var(--wtf-radius-md)",
      overflow: "hidden",
      aspectRatio: "1/1"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IMG + "ref-ig-03.jpg",
    alt: "Everyone's crush",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 20,
      bottom: 18
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    tone: "solid"
  }, "\u201CEVERYONE\u2019S CRUSH\u201D"))))), /*#__PURE__*/React.createElement(Footer, null));
}
function Product({
  product,
  onBack,
  onAdd
}) {
  const p = product;
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "wtf-container",
    style: {
      paddingBlock: "var(--wtf-space-4)"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onBack();
    },
    className: "wtf-nav__link"
  }, "\u2190 Back to shop")), /*#__PURE__*/React.createElement(QuoteHero, {
    tone: "wine",
    scene: p.scene,
    copy: p.notes
  }), /*#__PURE__*/React.createElement("section", {
    className: "wtf-section",
    style: {
      background: "var(--wtf-bg)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wtf-container",
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "var(--wtf-space-12)",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: "var(--wtf-radius-md)",
      overflow: "hidden",
      background: "var(--wtf-gradient-wine)",
      aspectRatio: "4/5",
      display: "grid",
      placeItems: "center"
    }
  }, p.image ? /*#__PURE__*/React.createElement("img", {
    src: p.image,
    alt: p.scene,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--wtf-font-display)",
      fontSize: 96,
      color: "rgba(255,255,255,0.5)",
      opacity: .6
    }
  }, "WTF")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, p.type), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--wtf-font-mono)",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: ".04em",
      fontSize: "var(--wtf-text-3xl)",
      margin: "var(--wtf-space-3) 0"
    }
  }, "\u201C", p.scene, "\u201D"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--wtf-text-secondary)"
    }
  }, p.notes, ". \uD558\uB098\uC758 \uC7A5\uBA74\uC744 \uC704\uD574 \uC870\uD5A5\uB41C, \uC624\uB798 \uB0A8\uB294 \uC794\uD5A5."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 10,
      margin: "var(--wtf-space-6) 0"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--wtf-font-mono)",
      fontSize: "var(--wtf-text-2xl)"
    }
  }, p.price), /*#__PURE__*/React.createElement("span", {
    className: "wtf-overline"
  }, "KRW")), /*#__PURE__*/React.createElement("div", {
    className: "wtf-cluster"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "wine",
    size: "lg",
    onClick: () => onAdd(p)
  }, "Add to cart"), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    size: "lg"
  }, "Sample first")), /*#__PURE__*/React.createElement("div", {
    className: "wtf-cluster",
    style: {
      marginTop: "var(--wtf-space-6)"
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    dot: "success"
  }, "In stock"), /*#__PURE__*/React.createElement(Tag, null, "Gift wrap free"), /*#__PURE__*/React.createElement(Tag, {
    bracket: true
  }, "Cruelty-free"))))), /*#__PURE__*/React.createElement("section", {
    className: "wtf-section",
    style: {
      background: "var(--wtf-bg-sunken)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wtf-container wtf-container--narrow",
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Scent notes"), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "6px 0 var(--wtf-space-8)"
    }
  }, "The pyramid"), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "left"
    }
  }, /*#__PURE__*/React.createElement(ScentPyramid, {
    notes: [{
      tier: "TOP",
      name: "Pink pepper · Bergamot"
    }, {
      tier: "HEART",
      name: p.notes
    }, {
      tier: "BASE",
      name: "Smoked oud · Amber · Musk"
    }]
  })))), /*#__PURE__*/React.createElement("section", {
    className: "wtf-grain",
    style: {
      background: "var(--wtf-bg-wine)",
      color: "var(--wtf-text-on-wine)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wtf-container",
    style: {
      paddingBlock: "var(--wtf-space-32)",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--wtf-font-display)",
      fontWeight: 300,
      fontStyle: "italic",
      fontSize: "clamp(1.8rem,3.5vw,3rem)",
      maxWidth: "24ch",
      margin: "0 auto",
      color: "var(--wtf-text-on-wine)"
    }
  }, "\uD5A5\uC740 \uB9D0\uBCF4\uB2E4 \uB290\uB9AC\uACE0 \uC870\uC6A9\uD558\uC9C0\uB9CC, \uB354 \uC815\uD655\uD558\uAC8C \uB0A8\uB294\uB2E4."))), /*#__PURE__*/React.createElement(Footer, null));
}
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    className: "wtf-dark",
    style: {
      background: "var(--wtf-bg-wine-deep)",
      color: "rgba(255,255,255,0.8)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wtf-container",
    style: {
      paddingBlock: "var(--wtf-space-16)",
      display: "grid",
      gridTemplateColumns: "1.4fr 1fr",
      gap: "var(--wtf-space-12)",
      alignItems: "end"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--wtf-font-display)",
      fontWeight: 600,
      fontSize: 24,
      color: "var(--wtf-text-on-wine)"
    }
  }, "WHAT ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      opacity: .8
    }
  }, "THE"), " FUME"), /*#__PURE__*/React.createElement("p", {
    className: "wtf-overline",
    style: {
      color: "rgba(255,255,255,0.6)",
      marginTop: 10
    }
  }, "FEEL IT? FUME IT."), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: "40ch",
      marginTop: 12,
      fontSize: 14,
      color: "rgba(255,255,255,0.7)"
    }
  }, "ORRAK COMPANY \xB7 \uB2C8\uCE58 \uD504\uB798\uADF8\uB7F0\uC2A4 \uD558\uC6B0\uC2A4, Seoul.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "wtf-overline",
    style: {
      color: "rgba(255,255,255,0.6)"
    }
  }, "Join the list"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("input", {
    className: "wtf-input",
    placeholder: "you@domain.com",
    style: {
      background: "rgba(255,255,255,0.06)",
      borderColor: "rgba(255,255,255,0.24)",
      color: "#ffffff"
    }
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "wine"
  }, "Subscribe")))));
}
function CartDrawer({
  open,
  items,
  onClose,
  onRemove
}) {
  const total = items.reduce((s, it) => s + Number(String(it.price).replace(/,/g, "")), 0);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      zIndex: 1100,
      pointerEvents: open ? "auto" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: "absolute",
      inset: 0,
      background: "var(--wtf-overlay)",
      opacity: open ? 1 : 0,
      transition: "opacity .32s var(--wtf-ease-standard)"
    }
  }), /*#__PURE__*/React.createElement("aside", {
    style: {
      position: "absolute",
      top: 0,
      right: 0,
      height: "100%",
      width: 400,
      maxWidth: "90vw",
      background: "var(--wtf-bg-raised)",
      boxShadow: "var(--wtf-shadow-xl)",
      transform: open ? "translateX(0)" : "translateX(100%)",
      transition: "transform .32s var(--wtf-ease-standard)",
      display: "flex",
      flexDirection: "column",
      padding: "var(--wtf-space-6)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "var(--wtf-space-6)"
    }
  }, /*#__PURE__*/React.createElement("h4", {
    style: {
      margin: 0
    }
  }, "Your cart"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    className: "wtf-nav__link",
    style: {
      fontSize: 18
    }
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: "auto",
      display: "flex",
      flexDirection: "column",
      gap: "var(--wtf-space-4)"
    }
  }, items.length === 0 && /*#__PURE__*/React.createElement("p", {
    className: "wtf-quiet",
    style: {
      fontSize: 14
    }
  }, "Nothing here yet. Go feel something."), items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      borderBottom: "1px solid var(--wtf-hairline)",
      paddingBottom: "var(--wtf-space-3)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--wtf-font-mono)",
      fontWeight: 700,
      fontSize: 13,
      textTransform: "uppercase"
    }
  }, "\u201C", it.scene, "\u201D"), /*#__PURE__*/React.createElement("div", {
    className: "wtf-overline"
  }, it.type)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--wtf-font-mono)",
      fontSize: 13
    }
  }, it.price), /*#__PURE__*/React.createElement("button", {
    onClick: () => onRemove(i),
    className: "wtf-nav__link",
    style: {
      fontSize: 14
    }
  }, "\u2715"))))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid var(--wtf-border)",
      paddingTop: "var(--wtf-space-4)",
      marginTop: "var(--wtf-space-4)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: "var(--wtf-space-4)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "wtf-overline"
  }, "Total"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--wtf-font-mono)",
      fontSize: "var(--wtf-text-lg)"
    }
  }, total.toLocaleString(), " ", /*#__PURE__*/React.createElement("small", {
    className: "wtf-quiet"
  }, "KRW"))), /*#__PURE__*/React.createElement(Button, {
    variant: "wine",
    block: true,
    size: "lg",
    disabled: items.length === 0
  }, "Checkout"))));
}
Object.assign(window, {
  WTF_Header: Header,
  WTF_Home: Home,
  WTF_Product: Product,
  WTF_CartDrawer: CartDrawer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storefront/screens.jsx", error: String((e && e.message) || e) }); }

__ds_ns.ProductCard = __ds_scope.ProductCard;

__ds_ns.ScentNote = __ds_scope.ScentNote;

__ds_ns.ScentPyramid = __ds_scope.ScentPyramid;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Marquee = __ds_scope.Marquee;

__ds_ns.QuoteHero = __ds_scope.QuoteHero;

__ds_ns.StoryBlock = __ds_scope.StoryBlock;

__ds_ns.Navbar = __ds_scope.Navbar;

})();
