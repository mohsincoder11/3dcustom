import { useEffect, useState } from 'react'

const ORDER_EMAIL = import.meta.env.VITE_ORDER_EMAIL || 'hello@madeinlayers.com'

const colors = [
  { name: 'Forest', value: '#204a3c' },
  { name: 'Terracotta', value: '#e86e4d' },
  { name: 'Sunshine', value: '#f1bd3e' },
  { name: 'Sage', value: '#aab99b' },
  { name: 'Oat', value: '#e9dfc8' },
  { name: 'Charcoal', value: '#3d403d' },
]

const products = [
  { title: 'Personalized keychains', detail: 'Name, color, and a little personality.', spec: 'Approx. 55–70 mm · sample PLA', price: 'From ₹199*', kind: 'keychain', color: 'coral', order: 'Custom keychain' },
  { title: 'Desk nameplates', detail: 'A custom nameplate for your workspace.', spec: 'Approx. 150 mm wide · sample PLA', price: 'From ₹499*', kind: 'nameplate', color: 'green', order: 'Desk nameplate' },
  { title: 'Home & desk', detail: 'Small organizers and décor, made to order.', spec: 'Size and finish set per design', price: 'From ₹299*', kind: 'home', color: 'amber', order: 'Home or desk print' },
  { title: 'Useful little fixes', detail: 'Share the part, measurements, and use.', spec: 'Material and fit reviewed per request', price: 'Quote after review', kind: 'fix', color: 'sage', order: 'Functional part or repair' },
]

const faqItems = [
  { q: 'How do you calculate the price?', a: 'Sample policy: the quote considers size, print time, material, finish, design work, and quantity. The sample prices above are starting points only; we confirm the final price before printing.' },
  { q: 'Do I need a 3D model already?', a: 'No. The keychain and nameplate preview is a simple starting point. For another idea, send a description or reference image and we’ll tell you if design help is available. If you already have a model, attach it to the inquiry.' },
  { q: 'Which files can I send?', a: 'Sample accepted formats: STL, 3MF, OBJ, STEP, and STP. You can also attach a PNG, JPG, or PDF reference. Maximum attachment size is 2 MB per file.' },
  { q: 'What material and colors can you print?', a: 'Sample material shown: PLA in the colors displayed in the customizer. We confirm material suitability, available colors, and any limitations with your quote. The preview is illustrative and does not guarantee an exact color match.' },
  { q: 'How long does an order take?', a: 'Sample estimate: 3–5 business days after you approve the design, plus delivery time. We’ll confirm the current estimate and pickup or shipping options with your quote.' },
  { q: 'Can I change or return a custom order?', a: 'Sample policy: changes are easiest before print approval. If an order arrives damaged or has a print defect, contact us with photos so we can review a replacement or refund. Set your actual change and return terms before launch.' },
  { q: 'Can you print parts for safety-critical use?', a: 'This sample service is for decorative, organizational, and non-critical parts. We review functional requests individually and don’t recommend printed parts for medical, vehicle, load-bearing, or other safety-critical use.' },
]

function Mark({ light = false }) {
  const [spinning, setSpinning] = useState(false)

  return (
    <a className={`brand ${light ? 'brand-light' : ''}`} href="#top" aria-label="BanaDo 3D home">
      <img
        className={spinning ? 'brand-logo-spin' : ''}
        src="/images/banado3d-mark.png"
        alt=""
        onClick={() => setSpinning(true)}
        onAnimationEnd={() => setSpinning(false)}
      />
      <span className="brand-copy">
        <b><span className="brand-word">Bana</span><span className="brand-accent">Do</span> <span className="brand-accent">3D</span></b>
        <small><span>You imagine it.</span><span className="brand-tagline-accent"> We make it.</span></small>
      </span>
    </a>
  )
}

function Arrow({ diagonal = false }) {
  return <svg className={diagonal ? 'arrow-icon diagonal' : 'arrow-icon'} viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>
}

function ProductArt({ kind }) {
  return (
    <div className={`product-art art-${kind}`} aria-hidden="true">
      {kind === 'keychain' && <div className="keyring"><span className="ring"/><span className="ring-link"/><span className="key-tag">hello!</span></div>}
      {kind === 'nameplate' && <div className="mini-plate"><span>YOUR NAME</span></div>}
      {kind === 'home' && <><div className="mini-planter"><i/><i/><i/></div><div className="mini-pot"><span/></div></>}
      {kind === 'fix' && <><div className="mini-hook"/><div className="mini-cable"/></>}
    </div>
  )
}

function ProductCard({ item, onSelect }) {
  return (
    <a className={`product-card ${item.color}`} href="#order" onClick={() => onSelect(item.order)}>
      <ProductArt kind={item.kind} />
      <div className="product-copy"><div><h3>{item.title}</h3><p>{item.detail}</p><span className="product-spec">{item.spec}</span><span className="product-price">{item.price}</span></div><span className="round-arrow"><Arrow diagonal /></span></div>
    </a>
  )
}

function CustomStudio({ onSave }) {
  const [tab, setTab] = useState('keychain')
  const [text, setText] = useState('Your name')
  const [color, setColor] = useState(colors[0])
  const [font, setFont] = useState('Manrope')
  const [submitted, setSubmitted] = useState(false)
  const isKeychain = tab === 'keychain'

  const submitDesign = (event) => {
    event.preventDefault()
    onSave({ type: tab, text: text.trim() || 'Your name', color: color.name, font })
    setSubmitted(true)
  }

  return (
    <section className="section custom-section" id="custom-studio">
      <div className="section-heading">
        <div><span className="eyebrow">A tiny design studio, right here</span><h2>Make it yours.</h2></div>
        <p>Start with a name. Pick a color. We’ll make it real, one layer at a time.</p>
      </div>
      <div className="customizer">
        <div className="custom-preview">
          <div className="preview-top"><span className="preview-label"><span className="live-dot"/> LIVE PREVIEW</span><span className="preview-note">A little preview of the real thing</span></div>
          <div className="preview-object-wrap">
            <div className={`preview-object ${isKeychain ? 'preview-keychain' : 'preview-nameplate'}`} style={{ '--object-color': color.value, '--preview-font': font }}>
              {isKeychain && <span className="preview-key-ring"/>}
              <span className="preview-text">{text.trim() || (isKeychain ? 'Your name' : 'Your name')}</span>
            </div>
          </div>
          <div className="preview-caption"><span>Made to order in your chosen color</span><span className="layer-icon">▤</span></div>
        </div>
        <form className="custom-controls" onSubmit={submitDesign}>
          <div className="control-heading"><div><span className="eyebrow">Custom studio</span><h3>Build your idea</h3></div><span className="step-chip">01 / 02</span></div>
          <div className="toggle-tabs" role="tablist" aria-label="Choose a custom product">
            <button type="button" role="tab" aria-selected={isKeychain} className={isKeychain ? 'active' : ''} onClick={() => { setTab('keychain'); setSubmitted(false) }}>Keychain <span>↗</span></button>
            <button type="button" role="tab" aria-selected={!isKeychain} className={!isKeychain ? 'active' : ''} onClick={() => { setTab('nameplate'); setSubmitted(false) }}>Desk nameplate <span>↗</span></button>
          </div>
          <label className="field-label" htmlFor="preview-text">Name or short text <span>{text.length}/18</span></label>
          <input id="preview-text" className="text-input" maxLength={18} value={text} onChange={(event) => { setText(event.target.value); setSubmitted(false) }} placeholder="Type something lovely" />
          <div className="control-row">
            <fieldset className="color-field"><legend>Pick a color</legend><div className="swatches">{colors.map((item) => <button key={item.name} type="button" aria-label={item.name} aria-pressed={color.name === item.name} title={item.name} className={color.name === item.name ? 'selected' : ''} style={{ '--swatch': item.value }} onClick={() => setColor(item)} />)}</div></fieldset>
            {!isKeychain && <fieldset className="font-field"><legend>Type style</legend><div className="font-options">{['Manrope', 'Georgia', 'Arial'].map((name) => <button type="button" key={name} className={font === name ? 'selected' : ''} onClick={() => setFont(name)} style={{ fontFamily: name }}>{name === 'Manrope' ? 'Aa' : name === 'Georgia' ? 'Ag' : 'Ab'}</button>)}</div></fieldset>}
          </div>
          <div className="custom-submit-row"><div className="small-note">No commitment. We’ll confirm details before printing.</div><button className="button button-primary" type="submit">{submitted ? 'Design saved' : 'Use this design'} <Arrow /></button></div>
          {submitted && <p className="inline-success" role="status">Nice choice! Your design is ready to include in an order request below.</p>}
        </form>
      </div>
      <div className="custom-footnote"><span>✳</span> Every custom piece is printed just for you. Colors may vary slightly on screen.</div>
    </section>
  )
}

function OrderSection({ design, selectedItem, onItemChange }) {
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)
  const [selectedFile, setSelectedFile] = useState(null)
  const [item, setItem] = useState(selectedItem || 'Custom keychain')
  useEffect(() => {
    if (design) setItem(design.type === 'keychain' ? 'Custom keychain' : 'Desk nameplate')
  }, [design])
  useEffect(() => { if (selectedItem) setItem(selectedItem) }, [selectedItem])
  const submitOrder = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(event.currentTarget)
    setSending(true)
    setStatus('')
    try {
      let attachment
      if (selectedFile) {
        if (selectedFile.size > 2 * 1024 * 1024) throw new Error('Please keep each attachment under 2 MB.')
        attachment = await new Promise((resolve, reject) => {
          const reader = new FileReader()
          reader.onload = () => resolve({ name: selectedFile.name, data: String(reader.result).split(',')[1] })
          reader.onerror = () => reject(new Error('We could not read that file. Please try again.'))
          reader.readAsDataURL(selectedFile)
        })
      }
      const payload = {
        name: data.get('name'), email: data.get('email'), item,
        quantity: data.get('quantity'), details: data.get('details'),
        design, attachment, website: data.get('website'),
      }
      const response = await fetch('/api/inquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(result.error || `We could not send the request (${response.status}). Please try again or email ${ORDER_EMAIL}.`)
      setStatus('Thanks — your inquiry has been sent. We’ll reply with a quote before printing.')
      form.reset()
      setSelectedFile(null)
    } catch (error) {
      setStatus(error.message || 'We could not send your inquiry. Please try again or email us directly.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="section order-section" id="order">
      <div className="order-intro">
        <span className="eyebrow">Good things, made together</span><h2>Have an idea?<br/><em>Let’s make it.</em></h2>
        <p>Tell us a little about what you have in mind. We’ll get back to you with next steps and a quote before anything goes to print.</p>
        <div className="order-promise"><span className="promise-mark">✳</span><span><b>Thoughtful from the first layer.</b><small>Small batches · made to order · packed with care</small></span></div>
      </div>
      <form className="order-form" onSubmit={submitOrder}>
        <div className="form-title"><span>ORDER INQUIRY</span><span className="form-time">Quote first · no payment now</span></div>
        {design && <div className="attached-design"><span className="attached-dot"/> Custom design attached <b>{design.type === 'keychain' ? 'Keychain' : 'Nameplate'} · “{design.text}” · {design.color}</b></div>}
        <div className="order-paths"><div><b>Already have a model?</b><span>Attach STL, 3MF, OBJ, STEP or STP.</span></div><div><b>Starting with an idea?</b><span>Describe it or add a reference image.</span></div></div>
        <div className="form-grid">
          <label>Your name<input name="name" placeholder="Alex Morgan" autoComplete="name" required /></label>
          <label>Email address<input name="email" placeholder="alex@email.com" type="email" autoComplete="email" required /></label>
          <label>What would you like?<select name="item" value={item} onChange={(event) => { setItem(event.target.value); onItemChange(event.target.value) }}><option>Custom keychain</option><option>Desk nameplate</option><option>Home or desk print</option><option>Functional part or repair</option><option>I have a 3D file to print</option><option>I need design help</option></select></label>
          <label>How many?<select name="quantity" defaultValue="1"><option value="1">Just one</option><option value="2–5">2–5 pieces</option><option value="6–20">6–20 pieces</option><option value="20+">More than 20</option></select></label>
          <label className="form-wide">Attach a model or reference <span className="optional">OPTIONAL</span><input className="file-input" type="file" accept=".stl,.3mf,.obj,.step,.stp,.png,.jpg,.jpeg,.pdf" onChange={(event) => setSelectedFile(event.target.files?.[0] || null)} /><span className="file-help">{selectedFile ? `${selectedFile.name} · ${(selectedFile.size / 1024).toFixed(0)} KB` : 'STL, 3MF, OBJ, STEP, STP, PNG, JPG or PDF · max 2 MB'}</span></label>
          <label className="form-wide">Tell us about the idea<textarea name="details" rows="3" placeholder="Approx. size, how it will be used, colors, dimensions, or anything else that helps…" /></label>
          <label className="honeypot" aria-hidden="true" tabIndex="-1">Leave this field blank<input name="website" autoComplete="off" tabIndex="-1" /></label>
        </div>
        <div className="form-bottom"><span>We’ll review your idea and confirm a quote before printing.</span><button className="button button-dark" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send inquiry'} <Arrow /></button></div>
        <p className="privacy-note">Your contact details and attachment are sent through Resend to the studio inbox for this quote request. Only send files you have permission to share.</p>
        {status && <p className={`inline-success order-status ${status.startsWith('Thanks') ? '' : 'error'}`} role="status">{status}</p>}
      </form>
    </section>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [design, setDesign] = useState(null)
  const [selectedItem, setSelectedItem] = useState('Custom keychain')
  return (
    <>
      <header className="site-header" id="top">
        <div className="header-inner"><Mark />
          <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}><span/><span/></button>
          <nav className={menuOpen ? 'nav-open' : ''} aria-label="Main navigation" onClick={() => setMenuOpen(false)}><a href="#prints">What we print</a><a href="#custom-studio">Custom studio</a><a href="#how-it-works">How it works</a><a href="#studio">Our studio</a><a href="#faq">FAQ</a><a className="nav-order" href="#order">Start an order <Arrow /></a></nav>
        </div>
      </header>
      <div className="sample-notice"><b>Sample site data</b><span>Prices, turnaround, materials, and policy text are examples. Replace with your real business details before launch. Product and workshop images are illustrative.</span></div>
      <main>
        <section className="hero">
          <div className="hero-image" role="img" aria-label="Custom 3D printed nameplate, keychain, phone stand and desk accessories" />
          <div className="hero-wash" />
          <div className="hero-inner"><div className="hero-copy"><span className="eyebrow"><span className="eyebrow-dot"/> YOUR IDEA, MADE REAL</span><h1>Small ideas.<br/><em>Made tangible.</em></h1><p>Custom 3D prints for thoughtful gifts, everyday fixes, and all the lovely little things in between.</p><div className="hero-actions"><a className="button button-dark" href="#prints">See what we make <Arrow /></a><a className="text-link" href="#custom-studio">Make it personal <span>↗</span></a></div><div className="hero-note"><span className="tiny-spark">✳</span> Designed with you. Printed with care.</div></div></div>
          <div className="hero-index"><span>01</span><i/>MADE WITH YOU, IN EVERY LAYER</div>
        </section>
        <section className="section products-section" id="prints">
          <div className="section-heading"><div><span className="eyebrow">A little bit of useful, a little bit of fun</span><h2>Made for the everyday.</h2></div><a className="text-link section-link" href="#order">Have something else in mind? <span>↗</span></a></div>
          <div className="product-grid">{products.map((item) => <ProductCard key={item.kind} item={item} onSelect={setSelectedItem} />)}</div>
          <div className="price-note"><span className="price-note-mark">₹</span><p><b>Clear quote before we print.</b> Sample starting prices only; your quote reflects size, material, print time, finish, design work, and quantity.</p><a href="#order">Ask for a quote <Arrow /></a></div>
        </section>
        <CustomStudio onSave={setDesign} />
        <section className="service-info section" aria-label="Sample materials and delivery details">
          <div className="service-card"><span className="service-kicker">SAMPLE MATERIAL</span><b>PLA filament</b><p>A popular choice for decorative and desk items. We’ll confirm material suitability for each request.</p></div>
          <div className="service-card"><span className="service-kicker">SAMPLE TIMING</span><b>3–5 business days</b><p>Example production estimate after you approve the design; delivery time is additional.</p></div>
          <div className="service-card"><span className="service-kicker">SAMPLE DELIVERY</span><b>Pickup or shipping</b><p>Availability and delivery cost are confirmed with your quote and destination.</p></div>
        </section>
        <section className="how-section" id="how-it-works"><div className="how-inner"><div className="how-heading"><span className="eyebrow">Easy as one, two, three</span><h2>From “what if”<br/>to <em>in your hands.</em></h2></div><div className="steps"><article className="step"><span className="step-number">01</span><div><h3>Tell us your idea</h3><p>Pick a starting point or share a custom request. Add names, colors, sizes, and little details.</p></div><span className="step-arrow">↘</span></article><article className="step"><span className="step-number">02</span><div><h3>We’ll work it out</h3><p>We’ll check in about the design, timing, and cost. We only print once you’re happy with the plan.</p></div><span className="step-arrow">↘</span></article><article className="step"><span className="step-number">03</span><div><h3>Made, packed, yours</h3><p>Your piece is printed in our studio, checked by hand, and packed up for pickup or delivery.</p></div><span className="step-arrow">✳</span></article></div></div></section>
        <section className="studio-section section" id="studio">
          <figure className="studio-figure"><img src="/images/studio-process-concept.png" alt="Illustrative concept image of a desktop 3D printer making a small printed part"/><figcaption>Illustrative workshop concept image · replace with a photo of your real printer and work.</figcaption></figure>
          <div className="studio-copy"><span className="eyebrow">A small studio, thoughtful prints</span><h2>Made carefully,<br/><em>one layer at a time.</em></h2><p>We review each request, confirm the design and quote with you, then print after you approve the plan. The examples on this page are sample visuals until we add photos of your real products and process.</p><div className="studio-values"><span>01 <b>Discuss</b></span><span>02 <b>Approve</b></span><span>03 <b>Print</b></span></div><a className="text-link" href="#order">Tell us what you’re making <span>↗</span></a></div>
        </section>
        <section className="faq-section section" id="faq"><div className="faq-heading"><span className="eyebrow">A few useful answers</span><h2>Before you order.</h2><p>These are sample answers for the preview site. Update the materials, times, and policies to match how your studio works.</p></div><div className="faq-list">{faqItems.map((item) => <details className="faq-item" key={item.q}><summary>{item.q}<span>+</span></summary><p>{item.a}</p></details>)}</div></section>
        <OrderSection design={design} selectedItem={selectedItem} onItemChange={setSelectedItem} />
        <section className="end-note"><span>✳</span><p>Small-batch · made to order · shipped with care</p><span>✳</span></section>
      </main>
      <footer className="site-footer"><div className="footer-main"><Mark light /><div className="footer-message"><span className="eyebrow">A good idea looks good on you.</span><a href="#order">Let’s make something.<Arrow /></a></div><div className="footer-contact"><span>HAVE A QUESTION?</span><a href={`mailto:${ORDER_EMAIL}`}>{ORDER_EMAIL} <Arrow diagonal /></a><small>Sample contact · replace before launch</small></div></div><div className="footer-bottom"><span>© 2026 BanaDo 3D · Sample site</span><span>Thoughtfully made, one layer at a time.</span><a href="#top">Back to top ↑</a></div></footer>
    </>
  )
}

export default App
