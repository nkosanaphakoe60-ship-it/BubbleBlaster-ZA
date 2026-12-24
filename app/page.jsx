const features = [
  { number: "01", title: "132 bubble outlets", text: "A multi-hole design made for streams of bubbles and big outdoor fun." },
  { number: "02", title: "Easy-to-use fun", text: "A playful electric bubble blaster concept for parties, sunny days and family moments." },
  { number: "03", title: "Made for play", text: "Bring a little extra magic to birthdays, garden days and get-togethers." },
];

const faqs = [
  { q: "Can I order right now?", a: "Not yet. We are confirming the exact product, stock and delivery arrangements before opening orders." },
  { q: "How much will it cost?", a: "The final selling price will be published once the supplier confirms the one-unit product and shipping costs." },
  { q: "Where will you deliver?", a: "We are checking delivery coverage and timelines across South Africa. Confirmed details will appear here before launch." },
];

export default function Home() {
  return (
    <main>
      <div className="announcement"><span className="pulse" /> SOUTH AFRICA — LAUNCH PREPARATION IN PROGRESS</div>
      <header className="nav wrap">
        <a className="brand" href="#" aria-label="BubbleBlaster ZA home"><span className="brand-mark">B</span><span>BubbleBlaster <b>ZA</b></span></a>
        <a className="nav-link" href="#launch">Launch updates <span>↗</span></a>
      </header>

      <section className="hero wrap">
        <div className="hero-copy">
          <p className="eyebrow"><span>THE 132-HOLE ELECTRIC BUBBLE BLASTER</span></p>
          <h1>Make room for<br /><em>more bubbles.</em></h1>
          <p className="hero-lede">Big bubble energy is on its way. Get ready to turn ordinary playtime into a full-on bubble party.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#launch">Be first to know <span>→</span></a>
            <a className="text-link" href="#product">Meet the blaster <span>↓</span></a>
          </div>
          <div className="hero-note"><span className="note-icon">✳</span><span>Launching in South Africa<br /><b>Details being confirmed</b></span></div>
        </div>
        <div className="hero-art" aria-label="Illustration of a colourful bubble blaster">
          <div className="sun-disc" />
          <span className="bubble b1" /><span className="bubble b2" /><span className="bubble b3" /><span className="bubble b4" /><span className="bubble b5" />
          <div className="spark spark-one">✳</div><div className="spark spark-two">✦</div>
          <div className="blaster">
            <div className="barrel"><div className="holes">{Array.from({length: 12}, (_, i) => <i key={i} />)}</div></div>
            <div className="body"><div className="body-shine" /><div className="grip" /><div className="trigger" /><div className="badge-132">132<span>HOLES</span></div></div>
            <div className="handle" />
          </div>
          <div className="art-caption">LET THE FUN<br />BUBBLE UP.</div>
        </div>
      </section>

      <section className="ticker" aria-label="Store highlights"><div className="ticker-track"><span>BIG BUBBLES</span><b>✳</b><span>BIG FUN</span><b>✳</b><span>GOOD TIMES</span><b>✳</b><span>COMING SOON</span><b>✳</b><span>BIG BUBBLES</span><b>✳</b><span>BIG FUN</span></div></section>

      <section className="product-section wrap" id="product">
        <div className="section-intro"><p className="eyebrow">A LITTLE MORE WOW</p><h2>One blaster.<br /><em>So many bubbles.</em></h2></div>
        <div className="feature-list">{features.map((item) => <article className="feature" key={item.number}><span className="feature-number">{item.number}</span><div><h3>{item.title}</h3><p>{item.text}</p></div><span className="feature-arrow">↗</span></article>)}</div>
      </section>

      <section className="launch-band" id="launch"><div className="launch-inner wrap"><div><p className="eyebrow">GET READY, SOUTH AFRICA</p><h2>The bubble party<br /><em>is nearly here.</em></h2><p className="launch-copy">We’re confirming supplier stock, final pricing and delivery details before taking orders. No guesswork. Just the real details before you buy.</p></div><div className="launch-card"><div className="status"><span className="status-dot" /> PRE-LAUNCH</div><h3>We’re getting things ready.</h3><p>Product and fulfilment checks are underway. Check back soon for confirmed launch information.</p><a href="mailto:hello@bubbleblaster.co.za?subject=BubbleBlaster%20ZA%20launch%20updates" className="button button-lime">Email me updates <span>↗</span></a><small>No checkout is open yet.</small></div></div></section>

      <section className="faq wrap"><div className="faq-heading"><p className="eyebrow">GOOD TO KNOW</p><h2>Quick answers.<br /><em>No surprises.</em></h2></div><div className="faq-list">{faqs.map((item, i) => <details key={item.q} open={i === 0}><summary>{item.q}<span>+</span></summary><p>{item.a}</p></details>)}</div></section>

      <footer className="footer"><div className="wrap footer-inner"><a className="brand brand-footer" href="#"><span className="brand-mark">B</span><span>BubbleBlaster <b>ZA</b></span></a><p>Big bubbles. Big fun. Made for good days.</p><span>© {new Date().getFullYear()} BubbleBlaster ZA</span></div><div className="wrap footer-bottom">South Africa <span>Product details and availability will be confirmed before launch.</span></div></footer>
    </main>
  );
}
