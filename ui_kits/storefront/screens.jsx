/* WHAT THE FUME — Storefront UI kit · screen sections
   Composes the design-system components (window namespace) + brand imagery.
   Exports screens to window for index.html to mount. */
const DS = window.WHATTHEFUMEDESIGNV1_f4d113;
const { Navbar, Button, Tag, ProductCard, ScentPyramid, StoryBlock, QuoteHero, Marquee, Eyebrow, Card, Input } = DS;

const IMG = "../../assets/reference/";
const PRODUCTS = [
  { id: "dnd", scene: "DO NOT DISTURB", type: "EXTRAIT DE PARFUM · 50ML", notes: "Smoked oud · leather · warm amber", price: "84,000", rank: "BEST 01", image: IMG + "ref-product-02.jpg" },
  { id: "muse", scene: "BE MY MUSE", type: "EXTRAIT DE PARFUM · 50ML", notes: "Rose · saffron · fig · musk", price: "84,000", rank: "BEST 02", image: IMG + "ref-product-01.jpg" },
  { id: "crush", scene: "EVERYONE'S CRUSH", type: "EXTRAIT DE PARFUM · 50ML", notes: "Peach · neroli · white musk", price: "84,000", image: IMG + "ref-ig-03.jpg" },
  { id: "exwed", scene: "EX'S WEDDING INVITE", type: "EXTRAIT DE PARFUM · 50ML", notes: "Red rose · powder · cold silk", price: "84,000", image: IMG + "ref-detail-hero.jpg" },
  { id: "first", scene: "FIRST DATE PREP", type: "REED DIFFUSER · 200ML", notes: "Bergamot · peach · clean cotton", price: "54,000" },
  { id: "guests", scene: "GUESTS ARE COMING", type: "REED DIFFUSER · 200ML", notes: "Fig leaf · truffle · dry cedar", price: "54,000", image: IMG + "ref-ig-01.jpg" },
];

const NAV_LINKS = [{ label: "Shop" }, { label: "Scenes" }, { label: "Story" }, { label: "Stores" }];

function Header({ cartCount, onCart, onHome }) {
  return (
    <header style={{ position: "sticky", top: 0, zIndex: 100, background: "var(--wtf-bg-wine-deep)", borderBottom: "1px solid rgba(255,255,255,0.14)" }} className="wtf-dark">
      <div className="wtf-container" style={{ paddingBlock: 0 }}>
        <div className="wtf-nav" style={{ height: "4rem" }}>
          <a onClick={onHome} style={{ cursor: "pointer", fontFamily: "var(--wtf-font-display)", fontWeight: 600, fontSize: 20, letterSpacing: ".02em", color: "var(--wtf-text-on-wine)" }}>
            WHAT <span style={{ fontSize: 12, verticalAlign: "middle", opacity: .8 }}>THE</span> FUME
          </a>
          <ul className="wtf-nav__links" style={{ margin: 0 }}>
            {NAV_LINKS.map((l, i) => (
              <li key={i}><a href="#" onClick={(e) => e.preventDefault()} className="wtf-nav__link" style={{ color: "rgba(255,255,255,0.72)" }}>{l.label}</a></li>
            ))}
          </ul>
          <Button variant="outline" size="sm" onClick={onCart} style={{ borderColor: "rgba(255,255,255,0.5)", color: "#ffffff" }}>
            Cart · {cartCount}
          </Button>
        </div>
      </div>
      <div className="wtf-on-wine" style={{ background: "var(--wtf-bg-wine)" }}>
        <Marquee items={["FEEL IT?", "FUME IT.", "FEEL IT?", "FUME IT.", "FEEL IT?", "FUME IT."]} />
      </div>
    </header>
  );
}

function Home({ onOpenProduct, onAdd }) {
  return (
    <div>
      {/* HERO */}
      <section className="wtf-grain" style={{ position: "relative", background: "var(--wtf-bg-wine-deep)", color: "var(--wtf-text-on-wine)", overflow: "hidden" }}>
        <div className="wtf-container" style={{ paddingBlock: "var(--wtf-space-24)", display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: "var(--wtf-space-12)", alignItems: "center" }}>
          <div>
            <p className="wtf-overline" style={{ color: "rgba(255,255,255,0.7)" }}>감정의 새로운 언어 · A New Language of Emotion</p>
            <h1 style={{ fontFamily: "var(--wtf-font-display)", fontWeight: 300, fontSize: "clamp(3rem,6vw,5.5rem)", lineHeight: 1.02, letterSpacing: "-.02em", color: "var(--wtf-text-on-wine)", margin: "var(--wtf-space-5) 0" }}>
              Don&rsquo;t say it.<br /><em style={{ fontStyle: "italic", color: "#ffffff" }}>Spray it.</em>
            </h1>
            <p style={{ maxWidth: "42ch", color: "rgba(255,255,255,0.85)", fontSize: "var(--wtf-text-lg)" }}>
              우리는 좋은 냄새보다 <strong>정확한 상황</strong>을 만듭니다. 말로 꺼내는 순간 흐려지는 감정을, 향으로 남깁니다.
            </p>
            <div className="wtf-cluster" style={{ marginTop: "var(--wtf-space-8)" }}>
              <Button variant="wine" size="lg" onClick={() => onOpenProduct(PRODUCTS[0])}>Feel it →</Button>
              <Button variant="outline" size="lg" style={{ borderColor: "rgba(255,255,255,0.5)", color: "#ffffff" }}>Explore scenes</Button>
            </div>
          </div>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", top: -70, left: -20, fontFamily: "var(--wtf-font-display)", fontWeight: 300, fontSize: 220, lineHeight: .5, color: "var(--wtf-wine-500)", opacity: .5 }}>&ldquo;</span>
            <img src={IMG + "ref-product-01.jpg"} alt="WHAT THE FUME bottle" style={{ width: "100%", borderRadius: "var(--wtf-radius-md)", boxShadow: "var(--wtf-shadow-xl)" }} />
          </div>
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="wtf-section" style={{ background: "var(--wtf-bg)" }}>
        <div className="wtf-container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "var(--wtf-space-8)" }}>
            <div>
              <Eyebrow>The lineup</Eyebrow>
              <h2 style={{ margin: "6px 0 0" }}>Situations, bottled.</h2>
            </div>
            <a href="#" onClick={(e) => e.preventDefault()} className="wtf-nav__link">View all →</a>
          </div>
          <div className="wtf-grid wtf-grid--3">
            {PRODUCTS.slice(0, 6).map((p) => (
              <div key={p.id} onClick={() => onOpenProduct(p)} style={{ cursor: "pointer" }}>
                <ProductCard {...p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDITORIAL QUOTE — wine */}
      <section className="wtf-grain" style={{ background: "var(--wtf-bg-wine)", color: "var(--wtf-text-on-wine)" }}>
        <div className="wtf-container" style={{ paddingBlock: "var(--wtf-space-32)", textAlign: "center" }}>
          <span className="wtf-quote-mark wtf-quote-mark--cream">&ldquo;</span>
          <p style={{ fontFamily: "var(--wtf-font-display)", fontWeight: 300, fontSize: "clamp(2rem,4vw,3.25rem)", lineHeight: 1.25, maxWidth: "20ch", margin: "0 auto", color: "var(--wtf-text-on-wine)" }}>
            말하지 않아도 알아봐줬으면 하는 날을 위해.
          </p>
          <p className="wtf-overline" style={{ color: "rgba(255,255,255,0.7)", marginTop: "var(--wtf-space-8)" }}>WHAT THE FUME · BRAND STORY</p>
        </div>
      </section>

      {/* SCENE STRIP — editorial imagery */}
      <section className="wtf-section" style={{ background: "var(--wtf-bg-sunken)" }}>
        <div className="wtf-container" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--wtf-space-6)" }}>
          <div style={{ position: "relative", borderRadius: "var(--wtf-radius-md)", overflow: "hidden", aspectRatio: "1/1" }}>
            <img src={IMG + "ref-ig-01.jpg"} alt="Guests are coming" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", left: 20, bottom: 18 }}><Tag tone="solid">&ldquo;GUESTS ARE COMING&rdquo;</Tag></div>
          </div>
          <div style={{ position: "relative", borderRadius: "var(--wtf-radius-md)", overflow: "hidden", aspectRatio: "1/1" }}>
            <img src={IMG + "ref-ig-03.jpg"} alt="Everyone's crush" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", left: 20, bottom: 18 }}><Tag tone="solid">&ldquo;EVERYONE&rsquo;S CRUSH&rdquo;</Tag></div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Product({ product, onBack, onAdd }) {
  const p = product;
  return (
    <div>
      <div className="wtf-container" style={{ paddingBlock: "var(--wtf-space-4)" }}>
        <a href="#" onClick={(e) => { e.preventDefault(); onBack(); }} className="wtf-nav__link">← Back to shop</a>
      </div>
      {/* Quote hero */}
      <QuoteHero tone="wine" scene={p.scene} copy={p.notes} />

      {/* Buy row */}
      <section className="wtf-section" style={{ background: "var(--wtf-bg)" }}>
        <div className="wtf-container" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--wtf-space-12)", alignItems: "center" }}>
          <div style={{ borderRadius: "var(--wtf-radius-md)", overflow: "hidden", background: "var(--wtf-gradient-wine)", aspectRatio: "4/5", display: "grid", placeItems: "center" }}>
            {p.image
              ? <img src={p.image} alt={p.scene} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              : <span style={{ fontFamily: "var(--wtf-font-display)", fontSize: 96, color: "rgba(255,255,255,0.5)", opacity: .6 }}>WTF</span>}
          </div>
          <div>
            <Eyebrow>{p.type}</Eyebrow>
            <h2 style={{ fontFamily: "var(--wtf-font-mono)", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".04em", fontSize: "var(--wtf-text-3xl)", margin: "var(--wtf-space-3) 0" }}>&ldquo;{p.scene}&rdquo;</h2>
            <p style={{ color: "var(--wtf-text-secondary)" }}>{p.notes}. 하나의 장면을 위해 조향된, 오래 남는 잔향.</p>
            <div style={{ display: "flex", alignItems: "baseline", gap: 10, margin: "var(--wtf-space-6) 0" }}>
              <span style={{ fontFamily: "var(--wtf-font-mono)", fontSize: "var(--wtf-text-2xl)" }}>{p.price}</span>
              <span className="wtf-overline">KRW</span>
            </div>
            <div className="wtf-cluster">
              <Button variant="wine" size="lg" onClick={() => onAdd(p)}>Add to cart</Button>
              <Button variant="outline" size="lg">Sample first</Button>
            </div>
            <div className="wtf-cluster" style={{ marginTop: "var(--wtf-space-6)" }}>
              <Tag dot="success">In stock</Tag>
              <Tag>Gift wrap free</Tag>
              <Tag bracket>Cruelty-free</Tag>
            </div>
          </div>
        </div>
      </section>

      {/* Notes pyramid — paper */}
      <section className="wtf-section" style={{ background: "var(--wtf-bg-sunken)" }}>
        <div className="wtf-container wtf-container--narrow" style={{ textAlign: "center" }}>
          <Eyebrow>Scent notes</Eyebrow>
          <h3 style={{ margin: "6px 0 var(--wtf-space-8)" }}>The pyramid</h3>
          <div style={{ textAlign: "left" }}>
            <ScentPyramid notes={[
              { tier: "TOP", name: "Pink pepper · Bergamot" },
              { tier: "HEART", name: p.notes },
              { tier: "BASE", name: "Smoked oud · Amber · Musk" },
            ]} />
          </div>
        </div>
      </section>

      {/* Message block — wine */}
      <section className="wtf-grain" style={{ background: "var(--wtf-bg-wine)", color: "var(--wtf-text-on-wine)" }}>
        <div className="wtf-container" style={{ paddingBlock: "var(--wtf-space-32)", textAlign: "center" }}>
          <p style={{ fontFamily: "var(--wtf-font-display)", fontWeight: 300, fontStyle: "italic", fontSize: "clamp(1.8rem,3.5vw,3rem)", maxWidth: "24ch", margin: "0 auto", color: "var(--wtf-text-on-wine)" }}>
            향은 말보다 느리고 조용하지만, 더 정확하게 남는다.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <footer className="wtf-dark" style={{ background: "var(--wtf-bg-wine-deep)", color: "rgba(255,255,255,0.8)" }}>
      <div className="wtf-container" style={{ paddingBlock: "var(--wtf-space-16)", display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: "var(--wtf-space-12)", alignItems: "end" }}>
        <div>
          <div style={{ fontFamily: "var(--wtf-font-display)", fontWeight: 600, fontSize: 24, color: "var(--wtf-text-on-wine)" }}>WHAT <span style={{ fontSize: 13, opacity: .8 }}>THE</span> FUME</div>
          <p className="wtf-overline" style={{ color: "rgba(255,255,255,0.6)", marginTop: 10 }}>FEEL IT? FUME IT.</p>
          <p style={{ maxWidth: "40ch", marginTop: 12, fontSize: 14, color: "rgba(255,255,255,0.7)" }}>ORRAK COMPANY · 니치 프래그런스 하우스, Seoul.</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <span className="wtf-overline" style={{ color: "rgba(255,255,255,0.6)" }}>Join the list</span>
          <div style={{ display: "flex", gap: 8 }}>
            <input className="wtf-input" placeholder="you@domain.com" style={{ background: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.24)", color: "#ffffff" }} />
            <Button variant="wine">Subscribe</Button>
          </div>
        </div>
      </div>
    </footer>
  );
}

function CartDrawer({ open, items, onClose, onRemove }) {
  const total = items.reduce((s, it) => s + Number(String(it.price).replace(/,/g, "")), 0);
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1100, pointerEvents: open ? "auto" : "none" }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "var(--wtf-overlay)", opacity: open ? 1 : 0, transition: "opacity .32s var(--wtf-ease-standard)" }} />
      <aside style={{ position: "absolute", top: 0, right: 0, height: "100%", width: 400, maxWidth: "90vw", background: "var(--wtf-bg-raised)", boxShadow: "var(--wtf-shadow-xl)", transform: open ? "translateX(0)" : "translateX(100%)", transition: "transform .32s var(--wtf-ease-standard)", display: "flex", flexDirection: "column", padding: "var(--wtf-space-6)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--wtf-space-6)" }}>
          <h4 style={{ margin: 0 }}>Your cart</h4>
          <button onClick={onClose} className="wtf-nav__link" style={{ fontSize: 18 }}>✕</button>
        </div>
        <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column", gap: "var(--wtf-space-4)" }}>
          {items.length === 0 && <p className="wtf-quiet" style={{ fontSize: 14 }}>Nothing here yet. Go feel something.</p>}
          {items.map((it, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid var(--wtf-hairline)", paddingBottom: "var(--wtf-space-3)" }}>
              <div>
                <div style={{ fontFamily: "var(--wtf-font-mono)", fontWeight: 700, fontSize: 13, textTransform: "uppercase" }}>&ldquo;{it.scene}&rdquo;</div>
                <div className="wtf-overline">{it.type}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontFamily: "var(--wtf-font-mono)", fontSize: 13 }}>{it.price}</span>
                <button onClick={() => onRemove(i)} className="wtf-nav__link" style={{ fontSize: 14 }}>✕</button>
              </div>
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid var(--wtf-border)", paddingTop: "var(--wtf-space-4)", marginTop: "var(--wtf-space-4)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "var(--wtf-space-4)" }}>
            <span className="wtf-overline">Total</span>
            <span style={{ fontFamily: "var(--wtf-font-mono)", fontSize: "var(--wtf-text-lg)" }}>{total.toLocaleString()} <small className="wtf-quiet">KRW</small></span>
          </div>
          <Button variant="wine" block size="lg" disabled={items.length === 0}>Checkout</Button>
        </div>
      </aside>
    </div>
  );
}

Object.assign(window, { WTF_Header: Header, WTF_Home: Home, WTF_Product: Product, WTF_CartDrawer: CartDrawer });
