import { useEffect, useRef, useState } from 'react'

const ORDER_EMAIL = import.meta.env.VITE_ORDER_EMAIL || 'hello@madeinlayers.com'

const colors = [
  { name: 'Forest', value: '#204a3c' },
  { name: 'Terracotta', value: '#e86e4d' },
  { name: 'Sunshine', value: '#f1bd3e' },
  { name: 'Sage', value: '#aab99b' },
  { name: 'Oat', value: '#e9dfc8' },
  { name: 'Charcoal', value: '#3d403d' },
  { name: 'Cobalt blue', value: '#2368d8' },
  { name: 'Sky blue', value: '#67b5e8' },
]

const birthdayGiftSamples = [
  { name: 'Aarav', initial: 'A', gender: 'Boy', animal: 'dinosaur', image: '/images/catalog/birthday-aarav.png', detail: 'Deep teal initial, raised name, and a tiny dinosaur.' },
  { name: 'Vihaan', initial: 'V', gender: 'Boy', animal: 'whale', image: '/images/catalog/birthday-vihaan.png', detail: 'Ocean-toned keepsake with a friendly whale.' },
  { name: 'Arjun', initial: 'A', gender: 'Boy', animal: 'lion', image: '/images/catalog/birthday-arjun.png', detail: 'Forest green letter with a smiling lion.' },
  { name: 'Kabir', initial: 'K', gender: 'Boy', animal: 'fox', image: '/images/catalog/birthday-kabir.png', detail: 'Terracotta letter with a little fox.' },
  { name: 'Reyansh', initial: 'R', gender: 'Boy', animal: 'turtle', image: '/images/catalog/birthday-reyansh.png', detail: 'Bold blue name with a friendly turtle.' },
  { name: 'Kinza', initial: 'K', gender: 'Girl', animal: 'bunny', image: '/images/catalog/birthday-kinza-led.png', detail: 'Blush pink script with a sweet bunny.' },
  { name: 'Rumaiza', initial: 'R', gender: 'Girl', animal: 'kitten', image: '/images/catalog/birthday-rumaiza-led.png', detail: 'Lilac initial with a tiny kitten and flowers.' },
]
const products = [
  { title: 'Keychains in every style', category: 'Made personal', detail: 'Fish, whales, clicker turtles, spinners, articulated animals, and more. Character requests need print permission.', examples: ['Fish', 'Whale', 'Clicker turtle', 'Spinner', 'More'], spec: 'Add a name, color, or custom shape', price: 'From ₹199*', kind: 'gifts', image: '/images/catalog/custom-gifts.jpg', alt: 'Colorful 3D-printed fish, whale, turtle, and spinner keychains', color: 'coral', order: 'Custom keychain' },
  { title: 'Personalized birthday gifts', category: 'Made for their day', detail: 'Birthday nameplates with a bold initial, the full name, and a playful animal accent.', examples: ['Boy & girl names', 'Big initial', 'Cute animals', 'Birthday keepsake'], spec: 'Choose a name, color, and animal', price: 'Quote after review', kind: 'birthday', image: birthdayGiftSamples[0].image, alt: 'Freestanding 3D printed birthday keepsake with a raised name and cute animal accent', color: 'coral', order: 'Personalized birthday gift' },
  { title: 'Desk & phone accessories', category: 'For your setup', detail: 'Phone stands, cable guides, device cases, and tidy desk helpers.', spec: 'Size and fit reviewed per design', price: 'From ₹299*', kind: 'desk', image: '/images/catalog/desk-accessories.jpg', alt: 'A set of 3D-printed desk organizers, pen holders, and cable accessories', color: 'green', order: 'Home or desk print' },
  { title: 'Custom device holders', category: 'A better angle', detail: 'Made-to-fit desktop phone stands, iPad and tablet holders, and mobile phone mounts.', examples: ['Desktop', 'iPad / tablet', 'Mobile phone'], spec: 'Share your device model and preferred angle', price: 'Quote after review', kind: 'stands', image: '/images/catalog/device-stands.jpg', alt: 'A phone and tablet supported by custom 3D-printed stands', color: 'sage', order: 'Device holder or stand' },
  { title: 'Home décor & planters', category: 'Made for home', detail: 'Vases, planters, organizers, and little details for your space.', spec: 'Decorative prints in suitable materials', price: 'From ₹299*', kind: 'decor', image: '/images/catalog/home-decor.jpg', alt: 'A ribbed 3D-printed planter and spiral vase', color: 'amber', order: 'Home or desk print' },
  { title: 'LED-lit prints', category: 'A little glow', detail: 'Custom desk lamps, night lights, name signs, and illuminated décor.', examples: ['Desk lamp', 'Night light', 'Name sign', 'More'], spec: 'LED parts and power options reviewed per design', price: 'Quote after review', kind: 'led', image: '/images/catalog/led-lights.jpg', alt: 'A 3D-printed LED lamp glowing warmly', color: 'amber', order: 'LED light or lamp' },
  { title: 'Miniatures & toys', category: 'Playful prints', detail: 'Mini figures, articulated toys, and original character designs.', spec: 'Design and scale confirmed before printing', price: 'Quote after review', kind: 'miniatures', image: '/images/catalog/miniatures.jpg', alt: 'An articulated 3D-printed gecko, fantasy creature, and robot', color: 'sage', order: 'Miniature or toy' },
  { title: 'Comic-style heroes & mech toys', category: 'Original characters', detail: 'Original hero figures, friendly robots, and custom sci-fi collectibles made for your shelf.', examples: ['Original heroes', 'Mech toys', 'Sci-fi', 'Custom colors'], spec: 'Design rights checked before printing', price: 'Quote after review', kind: 'characters', image: '/images/catalog/original-mech-toys.jpg', alt: 'An original 3D-printed modular mech toy on a display stand', color: 'sage', order: 'Character figure or toy' },
  { title: 'Fantasy creature toys', category: 'Original characters', detail: 'Whimsical, original mini creatures in nature, crystal, and ocean-inspired styles.', examples: ['Mini beasts', 'Fantasy', 'Ocean', 'Custom creature'], spec: 'Original designs or verified licensed files', price: 'Quote after review', kind: 'creatures', image: '/images/catalog/fantasy-creatures.jpg', alt: 'Three original 3D-printed fantasy creature miniatures on display bases', color: 'coral', order: 'Character figure or toy' },
  { title: 'Custom photo frames', category: 'Made to remember', detail: 'Personalized frames for photos, names, dates, and thoughtful gifts.', spec: 'Share photo size, orientation, and style', price: 'Quote after review', kind: 'frames', image: '/images/catalog/custom-frames.jpg', alt: 'A custom 3D-printed floral photo frame', color: 'coral', order: 'Custom photo frame' },
  { title: 'Devotional 3D frames', category: 'Made with devotion', detail: 'Framed devotional art with a raised 3D figure set against a printed background.', examples: ['Hanuman Ji', 'Lord Ram', 'Lord Ganesha', 'Custom backdrop'], spec: 'Frame size and relief depth confirmed before printing', price: 'Quote after review', kind: 'devotional', image: '/images/catalog/devotional-hanuman-frame.png', alt: 'A framed devotional artwork with a raised 3D Hanuman figure against a crimson mandala background', color: 'amber', order: 'Devotional 3D frame' },
  { title: 'Islamic 3D frames', category: 'Made with care', detail: 'Framed Islamic-inspired art with printed wallpaper and a separate raised 3D relief.', examples: ['Crescent & mosque', 'Kaaba relief', 'Geometric medallion', 'Custom colors'], spec: 'Printed background and raised PLA art, sized to request', price: 'Quote after review', kind: 'islamic', image: '/images/catalog/islamic-crescent-mosque-physical.png', alt: 'A framed Islamic-inspired 3D art print with a raised gold crescent and mosque on teal geometric wallpaper', color: 'green', order: 'Islamic 3D frame' },
  { title: 'Photo-to-3D couple miniatures', category: 'Made from your photo', detail: 'Turn a favorite couple photo into a small custom 3D-printed keepsake.', examples: ['Wedding couple', 'Casual pair', 'Anniversary pose', 'Custom outfit'], spec: 'Share a clear reference photo for a design preview', price: 'Quote after review', kind: 'couples', image: '/images/catalog/couple-miniature-wedding.png', alt: 'A physical FDM-printed wedding couple miniature on a small display base, with visible filament layers', color: 'coral', order: 'Couple miniature from photo' },
  { title: '3D Wall Art & Panels', category: 'Made to hang', detail: 'Original modular panels, layered reliefs, and custom pieces designed for your wall.', examples: ['Modular wave art', 'Geometric wall tiles', 'Botanical relief', 'Up to 3 colors'], spec: 'Panel size, mounting, and assembly checked for the Bambu Lab A1', price: 'Quote after review', kind: 'wallart', image: '/images/catalog/wall-art-modular-wave.png', alt: 'Original modular 3D-printed wall art assembled from raised matte PLA pieces inside a simple frame', color: 'sage', order: '3D wall art or panel' },
  { title: 'Functional parts', category: 'Useful by design', detail: 'Clips, brackets, hooks, knobs, and simple replacement parts.', spec: 'Fit and material reviewed per request', price: 'Quote after review', kind: 'parts', image: '/images/catalog/functional-parts.jpg', alt: 'A set of 3D-printed knobs, clips, hooks, and gears', color: 'green', order: 'Functional part or repair' },
  { title: 'Collectibles & display pieces', category: 'Show it off', detail: 'Sculptural objects and display pieces for shelves, desks, or gifts.', spec: 'Original or properly licensed designs', price: 'Quote after review', kind: 'collectibles', image: '/images/catalog/collectibles.jpg', alt: 'A colorful 3D-printed owl sculpture on a display base', color: 'coral', order: 'Collectible or display piece' },
]

const categoryOptions = {
  gifts: [
    { title: 'Personalized name tag', detail: 'Add a name, short message, or simple icon.' },
    { title: 'Flexi animal keychain', detail: 'Choose a sturdy articulated animal shape and color.' },
    { title: 'Fidget spinner', detail: 'A compact spinner-style keychain with a custom finish.' },
    { title: 'Bag tag or charm', detail: 'A small custom tag for a bag, keys, or a gift.' },
  ],
  desk: [
    { title: 'Pen cup and desk tray', detail: 'Match a simple organizer to your desk space.' },
    { title: 'Cable clips and guides', detail: 'Keep charging and desk cables arranged.' },
    { title: 'Phone and accessory dock', detail: 'A tidy place for everyday desk essentials.' },
    { title: 'Drawer labels and dividers', detail: 'Organize small items with a made-to-fit layout.' },
  ],
  stands: [
    { title: 'Desktop phone stand', detail: 'Choose a viewing angle and phone orientation.' },
    { title: 'Tablet or iPad holder', detail: 'Sized around your tablet and case.' },
    { title: 'Charging stand', detail: 'A simple stand with cable clearance.' },
    { title: 'Custom device mount', detail: 'Share the device model and where it will sit.' },
  ],
  decor: [
    { title: 'Planter pot', detail: 'Pick a size and a simple exterior pattern.' },
    { title: 'Vase or pen holder', detail: 'Choose a decorative shape for a shelf or desk.' },
    { title: 'Small storage bowl', detail: 'A useful catch-all for keys or small items.' },
    { title: 'Custom shelf décor', detail: 'Describe a shape, theme, and preferred dimensions.' },
  ],
  led: [
    { title: 'LED night-light shell', detail: 'A printed shade sized around a suitable light insert.' },
    { title: 'Personalized name sign', detail: 'Add a name or short text with a reviewed LED setup.' },
    { title: 'Desk lamp enclosure', detail: 'A custom printed body for compatible lighting hardware.' },
    { title: 'Illuminated photo frame', detail: 'A frame concept with the lighting parts reviewed separately.' },
  ],
  miniatures: [
    { title: 'Articulated turtle', detail: 'A chunky, print-in-place desk toy concept.' },
    { title: 'Flexi sea creature', detail: 'A rounded segmented toy with a custom color choice.' },
    { title: 'Friendly desk robot', detail: 'A compact figure with sturdy, simple features.' },
    { title: 'Mini animal set', detail: 'A small matching set in one, two, or up to three colors.' },
  ],
  characters: [
    { title: 'Original hero figure', detail: 'A custom original character with a simple display base.' },
    { title: 'Friendly mech toy', detail: 'A chunky robot design with broad color sections.' },
    { title: 'Custom mascot', detail: 'Turn your own character idea into a small figure.' },
    { title: 'Sci-fi rover toy', detail: 'A sturdy compact vehicle concept for a desk or shelf.' },
  ],
  creatures: [
    { title: 'Forest creature', detail: 'An original chunky creature with nature-inspired details.' },
    { title: 'Ocean companion', detail: 'A rounded sea-inspired toy in your chosen colors.' },
    { title: 'Crystal creature', detail: 'A simple sculptural fantasy figure with broad features.' },
    { title: 'Custom creature', detail: 'Describe a new original creature for a quote.' },
  ],
  wallart: [
    { title: 'Modular framed wall art', detail: 'A set of separate printed pieces assembled inside a simple frame.' },
    { title: 'Interlocking geometric tiles', detail: 'Small raised panels arranged together as a custom wall composition.' },
    { title: 'Layered botanical relief', detail: 'Broad leaf forms printed in layers and mounted to a backing panel.' },
    { title: 'Custom wall plaque', detail: 'Share a theme, size, and preferred colors for a made-to-order design.' },
  ],
  couples: [
    { title: 'Wedding couple miniature', detail: 'A simplified pair of figures styled from your wedding photo.' },
    { title: 'Everyday couple miniature', detail: 'A casual standing pose with colors based on your photo.' },
    { title: 'Anniversary keepsake', detail: 'A close pose on a display base, designed from your reference.' },
    { title: 'Custom pose and outfits', detail: 'Share a clear photo and tell us the pose, size, and colors you want.' },
  ],
  islamic: [
    { title: 'Crescent and mosque frame', detail: 'A raised crescent and mosque relief over a deep teal geometric printed background.' },
    { title: 'Kaaba relief frame', detail: 'A dimensional Kaaba form mounted in front of printed emerald and ivory arabesque wallpaper.' },
    { title: 'Geometric medallion frame', detail: 'A layered eight-point star medallion over an Islamic geometric printed background.' },
    { title: 'Custom Islamic art frame', detail: 'Choose a respectful geometric theme, palette, and frame size.' },
  ],
  devotional: [
    { title: 'Hanuman Ji frame', detail: 'Raised 3D Hanuman figure in front of a devotional printed backdrop.' },
    { title: 'Lord Ram frame', detail: 'A calm 3D Lord Ram figure with bow against a temple-inspired background.' },
    { title: 'Lord Ganesha frame', detail: 'A raised Ganesha figure in a decorative floral mandala setting.' },
    { title: 'Custom devotional frame', detail: 'Share a preferred deity, colors, frame size, and background style.' },
  ],
  frames: [
    { title: 'Photo frame', detail: 'Choose a photo size, orientation, and frame style.' },
    { title: 'Name and date frame', detail: 'Add a short name or date to a personalized design.' },
    { title: 'Desk photo stand', detail: 'A compact display for a favorite picture.' },
    { title: 'Collage frame', detail: 'Plan a multi-photo layout around your available space.' },
  ],
  parts: [
    { title: 'Replacement knob', detail: 'Share dimensions and a photo of the part to match.' },
    { title: 'Clip or cable holder', detail: 'A simple custom clip for a specific fit.' },
    { title: 'Hook or bracket', detail: 'Fit and intended use are checked before quoting.' },
    { title: 'Small repair part', detail: 'Attach a reference and measurements for review.' },
  ],
  birthday: [
    { title: 'Big initial nameplate', detail: 'Make the first letter the standout, with the full name along the base.' },
    { title: 'Animal birthday nameplate', detail: 'Choose a friendly animal accent to pair with the name.' },
    { title: 'Custom color name gift', detail: 'Pick a two-color look to match the birthday theme.' },
    { title: 'Personalized desk keepsake', detail: 'A small name display made for a desk or bedroom shelf.' },
  ],  collectibles: [
    { title: 'Original desk sculpture', detail: 'A small original display figure for a shelf or desk.' },
    { title: 'Display base', detail: 'Choose a size and style for a figure you already own.' },
    { title: 'Custom bust or figure', detail: 'Request an original design or provide a licensed model.' },
    { title: 'Gift collectible', detail: 'Personalize the theme, color, and display details.' },
  ],
}
const categorySearchKeywords = {
  gifts: 'keychain keychains key chain key chains keyring key rings fish whale turtle clicker spinner fidget bag tag charm personalized gift spider-man spiderman mario marion',
  desk: 'desk desktop organizer accessories pen cup tray cable guide clips phone dock storage nameplate name plate',
  stands: 'phone mobile smartphone holder stand ipad tablet device mount charging angle',
  decor: 'home decor décor planter vase pot bowl shelf organizer flower',
  led: 'led light lamp nightlight night light glowing illuminated sign name sign',
  miniatures: 'miniature miniatures toys toy figures articulated flexi animal turtle robot pokemon pokémon',
  characters: 'marvel dc superhero comic hero spiderman spider-man batman superman pokemon pokémon mech robot sci-fi',
  creatures: 'fantasy creature ocean sea forest dragon mini beast articulated animal pokemon pokémon',
  wallart: 'wall art wallart wall decor décor wall panel panels hanging mounted modular tiles geometric relief plaque sculpture raised 3d print home art decor',
  couples: 'couple couples pair partners wedding bride groom anniversary portrait photo picture custom miniature mini figure figurine 3d print likeness keepsake',
  islamic: 'islam islamic muslim muslims ramadan eid mosque masjid kaaba kaba crescent moon star arabesque geometric arabic wall art frame frames framed 3d relief print',
  devotional: 'devotional religious god hindu hinduism mandir prayer puja pooja spiritual hanuman hanumanji hanuman ji ram rama lord ram ganesha ganesh ganpati framed frame wall art 3d relief deity',
  frames: 'frame frames photo picture collage memory gift personalized',
  parts: 'functional replacement repair part knob clip bracket hook gear spare custom fit',
  birthday: 'birthday birthdays birthday gift gifts boy boys girl girls kids child name names nameplate initial letter animal personalized party present aarav vihaan arjun kabir reyansh kinza rumaiza bunny kitten',
  collectibles: 'collectible display sculpture figurine shelf desk owl model bust',
}

const searchSections = [
  { title: 'Home', subtitle: 'BanaDo 3D homepage', target: 'top', keywords: 'home start welcome hero about 3d printing custom prints', type: 'Page section' },
  { title: 'What we print', subtitle: 'Browse all product categories', target: 'prints', keywords: 'catalog products categories collection browse range', type: 'Page section' },
  { title: 'Custom design studio', subtitle: 'Build a keychain or desk nameplate', target: 'custom-studio', keywords: 'customizer generator design make create preview personalize name text nameplate name plate keychain colors color', type: 'Page section' },
  { title: 'Pricing, materials & delivery', subtitle: 'Sample service and order details', target: 'delivery', keywords: 'price pricing cost quote materials pla filament turnaround time delivery shipping pickup postage', type: 'Page section' },
  { title: 'How it works', subtitle: 'From idea to finished print', target: 'how-it-works', keywords: 'process steps order workflow idea approve print', type: 'Page section' },
  { title: 'Our studio', subtitle: 'About the printer and process', target: 'studio', keywords: 'studio printer bambu lab a1 quality workshop about process', type: 'Page section' },
  { title: 'Customer reviews', subtitle: 'Sample customer feedback', target: 'reviews', keywords: 'reviews feedback testimonials ratings customers', type: 'Page section' },
  { title: 'Frequently asked questions', subtitle: 'Answers about ordering and printing', target: 'faq', keywords: 'faq questions answers help support files return refund', type: 'Page section' },
  { title: 'Start an order', subtitle: 'Request a custom quote', target: 'order', keywords: 'order inquiry contact quote request submit upload model file stl 3mf obj step', type: 'Page section' },
]

const searchEntries = [
  ...products.map((item) => ({
    title: item.title,
    subtitle: item.detail,
    target: `category/${item.kind}`,
    keywords: `3d print printing ${item.category} ${item.detail} ${item.examples?.join(' ') || ''} ${categoryOptions[item.kind]?.map((option) => `${option.title} ${option.detail}`).join(' ') || ''} ${categorySearchKeywords[item.kind] || ''}`,
    type: 'Product category',
  })),
  ...searchSections,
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
function SearchIcon() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.5" stroke="currentColor" strokeWidth="1.8"/><path d="m16 16 4.1 4.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
}

function HeaderSearch({ onSelect }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const searchRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const closeOnOutsideClick = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setOpen(false)
        setQuery('')
        setActive(0)
      }
    }
    document.addEventListener('pointerdown', closeOnOutsideClick)
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick)
  }, [open])

  const results = query.trim()
    ? searchEntries.filter((entry) => {
      const terms = query.toLowerCase().trim().split(/\s+/)
      const haystack = `${entry.title} ${entry.subtitle} ${entry.keywords} ${entry.type}`.toLowerCase()
      return terms.every((term) => haystack.includes(term))
    }).slice(0, 7)
    : []

  const choose = (entry) => {
    onSelect(entry)
    setOpen(false)
    setQuery('')
    setActive(0)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') { setOpen(false); setQuery(''); return }
    if (event.key === 'ArrowDown' && results.length) { event.preventDefault(); setActive((index) => (index + 1) % results.length) }
    if (event.key === 'ArrowUp' && results.length) { event.preventDefault(); setActive((index) => (index - 1 + results.length) % results.length) }
    if (event.key === 'Enter' && results[active]) { event.preventDefault(); choose(results[active]) }
  }

  return (
    <div className="site-search" ref={searchRef}>
      <button className="site-search-toggle" type="button" aria-label={open ? 'Close search' : 'Search products and sections'} aria-expanded={open} onClick={() => setOpen((value) => !value)}><SearchIcon /></button>
      {open && <div className="site-search-panel">
        <input autoFocus type="search" role="combobox" aria-label="Search products and page sections" aria-expanded={results.length > 0} aria-controls="site-search-results" aria-autocomplete="list" placeholder="Search products and sections" value={query} onChange={(event) => { setQuery(event.target.value); setActive(0) }} onKeyDown={handleKeyDown} />
        {query.trim() ? <div className="site-search-results" id="site-search-results" role="listbox">
          {results.length ? results.map((entry, index) => <button type="button" role="option" aria-selected={index === active} className="site-search-result" key={`${entry.target}-${entry.title}`} onMouseEnter={() => setActive(index)} onClick={() => choose(entry)}><span className="site-search-result-copy"><b>{entry.title}</b><small>{entry.subtitle}</small></span><span className="site-search-result-type">{entry.type}</span></button>) : <p className="site-search-empty">No matches yet. Try another product or section.</p>}
        </div> : <p className="site-search-hint">Find a product, custom design, or page section.</p>}
      </div>}
    </div>
  )
}

function ProductArt({ item }) {
  return (
    <div className={`product-art art-${item.kind}`}>
      <img src={item.image} alt={item.alt} loading="lazy" />
      <span className="product-category">{item.category}</span>
    </div>
  )
}

function ProductCard({ item, onOpenCategory }) {
  return (
    <a className={`product-card ${item.color}`} href={`#category/${item.kind}`} onClick={(event) => { event.preventDefault(); onOpenCategory(item.kind) }}>
      <ProductArt item={item} />
      <div className="product-copy"><div><h3>{item.title}</h3><p>{item.detail}</p>{item.examples && <span className="product-examples">{item.examples.map((example) => <span key={example}>{example}</span>)}</span>}<span className="product-spec">Explore examples & options</span><span className="product-price">{item.price}</span></div><span className="round-arrow"><Arrow diagonal /></span></div>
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

function OrderSection({ design, selectedItem, onItemChange, categoryDetails, onClearCategoryDetails }) {
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)
  const [selectedFile, setSelectedFile] = useState(null)
  const [item, setItem] = useState(selectedItem || 'Custom keychain')
  const [keychainStyle, setKeychainStyle] = useState('')
  const [deviceType, setDeviceType] = useState('')
  const [ledStyle, setLedStyle] = useState('')
  const [characterStyle, setCharacterStyle] = useState('')
  useEffect(() => {
    if (design) setItem(design.type === 'keychain' ? 'Custom keychain' : 'Desk nameplate')
  }, [design])
  useEffect(() => { if (selectedItem) setItem(selectedItem) }, [selectedItem])
  useEffect(() => {
    if (item !== 'Custom keychain') setKeychainStyle('')
    if (item !== 'Device holder or stand') setDeviceType('')
    if (item !== 'LED light or lamp') setLedStyle('')
    if (item !== 'Character figure or toy') setCharacterStyle('')
  }, [item])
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
        quantity: data.get('quantity'),
        details: [keychainStyle ? `Keychain style: ${keychainStyle}` : '', deviceType ? `Device holder type: ${deviceType}` : '', ledStyle ? `LED print type: ${ledStyle}` : '', characterStyle ? `Character style: ${characterStyle}` : '', categoryDetails ? `Product selection: ${categoryDetails.category}${categoryDetails.option ? ` — ${categoryDetails.option}` : ''}${categoryDetails.colors ? `; colors (${categoryDetails.colors.length}): ${categoryDetails.colors.join(', ')}` : ''}` : '', data.get('details')].filter(Boolean).join('\n'),
        design, attachment, website: data.get('website'),
      }
      const response = await fetch('/api/inquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(result.error || `We could not send the request (${response.status}). Please try again or email ${ORDER_EMAIL}.`)
      setStatus('Thanks — your inquiry has been sent. We’ll reply with a quote before printing.')
      form.reset()
      setSelectedFile(null)
      setKeychainStyle('')
      setDeviceType('')
      setLedStyle('')
      setCharacterStyle('')
      onClearCategoryDetails?.()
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
        {categoryDetails && <div className="attached-design"><span className="attached-dot"/> Selection attached <b>{categoryDetails.category}{categoryDetails.option ? ` · ${categoryDetails.option}` : ''}{categoryDetails.colors ? ` · ${categoryDetails.colors.join(' + ')}` : ''}</b></div>}
        {design && <div className="attached-design"><span className="attached-dot"/> Custom design attached <b>{design.type === 'keychain' ? 'Keychain' : 'Nameplate'} · “{design.text}” · {design.color}</b></div>}
        <div className="order-paths"><div><b>Already have a model?</b><span>Attach STL, 3MF, OBJ, STEP or STP.</span></div><div><b>Starting with an idea?</b><span>Describe it or add a reference image.</span></div></div>
        <div className="form-grid">
          <label>Your name<input name="name" placeholder="Alex Morgan" autoComplete="name" required /></label>
          <label>Email address<input name="email" placeholder="alex@email.com" type="email" autoComplete="email" required /></label>
          <label>What would you like?<select name="item" value={item} onChange={(event) => { setItem(event.target.value); if (event.target.value !== 'Custom keychain') setKeychainStyle(''); if (event.target.value !== 'Device holder or stand') setDeviceType(''); if (event.target.value !== 'LED light or lamp') setLedStyle(''); if (event.target.value !== 'Character figure or toy') setCharacterStyle(''); onItemChange(event.target.value) }}><option>Custom keychain</option><option>Desk nameplate</option><option>Home or desk print</option><option>Device holder or stand</option><option>Custom photo frame</option><option>Personalized birthday gift</option><option>LED light or lamp</option><option>Character figure or toy</option><option>Functional part or repair</option><option>Miniature or toy</option><option>Collectible or display piece</option><option>Couple miniature from photo</option><option>3D wall art or panel</option><option>I have a 3D file to print</option><option>I need design help</option></select></label>
          {item === 'Custom keychain' && <label>Keychain style<select name="keychainStyle" value={keychainStyle} onChange={(event) => setKeychainStyle(event.target.value)}><option value="">Choose a style (optional)</option><option>Fish</option><option>Whale</option><option>Clicker turtle</option><option>Fidget spinner</option><option>Articulated animal</option><option>Custom character (my own or licensed design)</option><option>Other / help me choose</option></select><span className="file-help">For branded characters like Spider-Man or Mario, we’ll ask you to confirm you have permission to print the design.</span></label>}
          {item === 'Device holder or stand' && <label>What is it for?<select name="deviceType" value={deviceType} onChange={(event) => setDeviceType(event.target.value)}><option value="">Choose a device (optional)</option><option>Desktop phone stand</option><option>iPad / tablet holder</option><option>Mobile phone holder</option><option>Other device</option></select><span className="file-help">Include your device model, case thickness, and preferred viewing angle in the notes.</span></label>}
          {item === 'LED light or lamp' && <label>What kind of LED print?<select name="ledStyle" value={ledStyle} onChange={(event) => setLedStyle(event.target.value)}><option value="">Choose a style (optional)</option><option>Desk lamp</option><option>Night light</option><option>LED name sign</option><option>Illuminated photo frame</option><option>Other / help me choose</option></select><span className="file-help">Tell us if you prefer USB or battery power; we’ll confirm lighting parts and suitability before printing.</span></label>}
          {item === 'Character figure or toy' && <label>Character style<select name="characterStyle" value={characterStyle} onChange={(event) => setCharacterStyle(event.target.value)}><option value="">Choose a style (optional)</option><option>Original comic-style hero</option><option>Original mech or robot toy</option><option>Original fantasy creature</option><option>Custom creature design</option><option>Licensed character (rights required)</option><option>Other / help me choose</option></select><span className="file-help">Marvel, DC, Pokémon, and other branded character requests need verified commercial 3D-printing rights before acceptance.</span></label>}
          {item === 'Couple miniature from photo' && <p className="form-wide couple-photo-help">Upload a clear couple photo under 2 MB. Please get permission from everyone pictured; we’ll use it to prepare a design preview.</p>}
          <label>How many?<select name="quantity" defaultValue="1"><option value="1">Just one</option><option value="2–5">2–5 pieces</option><option value="6–20">6–20 pieces</option><option value="20+">More than 20</option></select></label>
          <label className={`form-wide file-upload-label ${selectedFile ? 'has-file' : ''}`}>
            <span className="file-upload-heading">Attach a model or photo reference <span className="optional">OPTIONAL</span></span>
            <span className="file-upload-control">
              <span className="file-upload-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 14.5v3A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5v-3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
              <span className="file-upload-copy"><b>{selectedFile ? selectedFile.name : 'Choose a file to upload'}</b><small>{selectedFile ? `${(selectedFile.size / 1024).toFixed(0)} KB · Ready to attach` : item === 'Couple miniature from photo' ? 'Add a clear couple photo for design review' : '3D model or reference image'}</small></span>
              <span className="file-upload-action">{selectedFile ? 'Change file' : 'Browse files'}</span>
              <input className="file-input" type="file" aria-label="Attach a model or photo reference" accept=".stl,.3mf,.obj,.step,.stp,.png,.jpg,.jpeg,.pdf" onChange={(event) => setSelectedFile(event.target.files?.[0] || null)} />
            </span>
            <span className="file-help">STL, 3MF, OBJ, STEP, STP, PNG, JPG or PDF · max 2 MB</span>
          </label>
          <label className="form-wide">Tell us about the idea<textarea name="details" rows="3" placeholder="Approx. size, how it will be used, colors, dimensions, or anything else that helps…" /></label>
          <label className="honeypot" aria-hidden="true" tabIndex="-1">Leave this field blank<input name="website" autoComplete="off" tabIndex="-1" /></label>
        </div>
        <div className="form-bottom"><span>We’ll review your idea and confirm a quote before printing.</span><button className="button button-dark" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send inquiry'} <Arrow /></button></div>
        <p className="privacy-note">Your contact details and attachment are sent through Resend to the studio inbox for this quote request. Only send files you have permission to share, including permission from everyone pictured in a photo.</p>
        {status && <p className={`inline-success order-status ${status.startsWith('Thanks') ? '' : 'error'}`} role="status">{status}</p>}
      </form>
    </section>
  )
}

const toyColorTiers = [
  { count: 1, title: 'One color', label: 'Simple & classic', copy: 'Choose one filament color for the whole toy.', colors: ['Cobalt blue'], image: '/images/catalog/toys-one-color.jpg', alt: 'Three sturdy, single-color blue FDM toy designs' },
  { count: 2, title: 'Two colors', label: 'A little contrast', copy: 'Pair blue with a second color for clear details.', colors: ['Cobalt blue', 'Oat'], image: '/images/catalog/toys-two-colors.jpg', alt: 'Three original toys in two broad blue and contrasting color regions' },
  { count: 3, title: 'Up to 3 colors', label: 'More personality', copy: 'Mix up to three colors per toy, including blue.', colors: ['Cobalt blue', 'Terracotta', 'Oat'], image: '/images/catalog/toys-three-colors.jpg', alt: 'Three original toys with blue, orange, and ivory color regions' },
]

const toyCategoryCopy = {
  miniatures: { title: 'Miniatures & toys', intro: 'Browse sturdy desk toys, simple articulated shapes, and small playful prints. Pick a color tier, then choose the filament shades you like.' },
  characters: { title: 'Comic-style heroes & mech toys', intro: 'Explore original hero figures, friendly robots, and sci-fi desk toys in A1-friendly shapes and color combinations.' },
  creatures: { title: 'Fantasy creature toys', intro: 'Meet original little creatures in solid, two-tone, or three-color combinations. Request a unique design or choose a sample style.' },
}

function ToyCategoryPage({ category, onBack, onOrder }) {
  const copy = toyCategoryCopy[category] || toyCategoryCopy.miniatures
  const [colorCount, setColorCount] = useState(1)
  const [selectedColors, setSelectedColors] = useState(['Cobalt blue'])
  const chooseTier = (tier) => { setColorCount(tier.count); setSelectedColors(tier.colors) }
  const toggleColor = (name) => setSelectedColors((current) => current.includes(name) ? (current.length > 1 ? current.filter((color) => color !== name) : current) : (current.length < colorCount ? [...current, name] : colorCount === 1 ? [name] : current))

  return (
    <section className="toy-category-page section" aria-labelledby="toy-category-title">
      <button type="button" className="toy-back-link" onClick={onBack}>← All products</button>
      <div className="toy-page-heading"><span className="eyebrow">Made for the Bambu Lab A1</span><h1 id="toy-category-title">{copy.title}</h1><p>{copy.intro}</p></div>
      <div className="toy-tier-grid">{toyColorTiers.map((tier) => <article className={`toy-tier-card ${colorCount === tier.count ? 'is-selected' : ''}`} key={tier.count}>
        <img src={tier.image} alt={tier.alt} />
        <div className="toy-tier-copy"><span className="toy-tier-label">{tier.label}</span><h2>{tier.title}</h2><p>{tier.copy}</p><span className="toy-tier-swatches">{tier.colors.map((name) => { const swatch = colors.find((color) => color.name === name); return <i key={name} title={name} style={{ '--toy-swatch': swatch?.value }} /> })}</span><button type="button" className="button button-dark" onClick={() => chooseTier(tier)}>Choose this option <Arrow /></button></div>
      </article>)}</div>
      <section className="toy-color-picker" aria-label="Choose toy colors">
        <div><span className="eyebrow">Your color mix</span><h2>Pick up to {colorCount} {colorCount === 1 ? 'color' : 'colors'}.</h2><p>Selected: {selectedColors.join(' + ') || 'Choose a color'} · max 3 colors per toy</p></div>
        <div className="toy-color-options">{colors.map((color) => <button type="button" key={color.name} className={selectedColors.includes(color.name) ? 'selected' : ''} aria-pressed={selectedColors.includes(color.name)} onClick={() => toggleColor(color.name)} disabled={!selectedColors.includes(color.name) && selectedColors.length >= colorCount && colorCount > 1}><i style={{ '--toy-swatch': color.value }} />{color.name}</button>)}</div>
        <p className="toy-print-note">Designed as sturdy FDM-printable examples for the A1’s standard 0.4 mm nozzle. Final model size, supports, and color setup are checked before quoting. Multicolor depends on the printer setup.</p>
        <button type="button" className="button button-primary toy-order-button" onClick={() => onOrder({ category: copy.title, colorCount: selectedColors.length, colors: selectedColors })}>Order this toy style <Arrow /></button>
      </section>
      <CategoryOptionsList options={categoryOptions[category]} onSelect={(option) => onOrder({ category: copy.title, option: option.title, colorCount: selectedColors.length, colors: selectedColors })} />
    </section>
  )
}
function CategoryOptionsList({ options, onSelect }) {
  return (
    <section className="category-options-section" aria-label="Popular options in this category">
      <div className="category-options-heading"><span className="eyebrow">Popular options</span><h2>Choose a starting point.</h2><p>Tap an option and we’ll attach it to your quote request.</p></div>
      <div className="category-options-grid">{options.map((option, index) => <article className="category-option-card" key={option.title}>
        <span className="category-option-number">{String(index + 1).padStart(2, '0')}</span><h3>{option.title}</h3><p>{option.detail}</p><button type="button" className="category-option-button" onClick={() => onSelect(option)}>Choose this option <Arrow /></button>
      </article>)}</div>
    </section>
  )
}
function ProductCategoryDetailPage({ item, onBack, onOrder }) {
  const examples = item.examples?.length ? item.examples : ['Custom size', 'Color options', 'Personalized finish']
  return (
    <section className="category-detail-page section" aria-labelledby="category-detail-title">
      <button type="button" className="toy-back-link" onClick={onBack}>← All products</button>
      <div className="category-detail-hero">
        <div className={`category-detail-art ${item.kind === 'birthday' ? 'birthday-detail-art' : item.kind === 'devotional' ? 'devotional-detail-art' : item.kind === 'islamic' ? 'islamic-detail-art' : ''}`}><img src={item.image} alt={item.alt} /></div>
        <div className="category-detail-copy"><span className="eyebrow">{item.category}</span><h1 id="category-detail-title">{item.title}</h1><p>{item.detail}</p><span className="product-spec">{item.spec}</span><span className="product-price">{item.price}</span><button type="button" className="button button-primary" onClick={() => onOrder({ category: item.title, order: item.order })}>Request a quote <Arrow /></button></div>
      </div>
      <div className="category-example-panel"><div><span className="eyebrow">Ways to make it yours</span><h2>Start with a style.</h2><p>Pick a starting point below, then tell us the size, color, and details you have in mind.</p></div><div className="category-example-chips">{examples.map((example) => <span key={example}>{example}</span>)}</div></div>
      <p className="category-print-note">Images are illustrative concepts. We’ll confirm the exact model, material, size, and printability on the Bambu Lab A1 before quoting.</p>
      {item.kind === 'birthday' ? <BirthdayGiftGallery item={item} onOrder={onOrder} /> : item.kind === 'devotional' ? <DevotionalFramesGallery item={item} onOrder={onOrder} /> : item.kind === 'islamic' ? <IslamicFramesGallery item={item} onOrder={onOrder} /> : item.kind === 'couples' ? <CoupleMiniaturesGallery item={item} onOrder={onOrder} /> : item.kind === 'wallart' ? <WallArtGallery item={item} onOrder={onOrder} /> : null}
      <CategoryOptionsList options={categoryOptions[item.kind]} onSelect={(option) => onOrder({ category: item.title, option: option.title, order: item.order })} />
    </section>
  )
}

function BirthdayGiftGallery({ item, onOrder }) {
  const [filter, setFilter] = useState('All')
  const visibleSamples = birthdayGiftSamples.filter((sample) => filter === 'All' || sample.gender === filter)

  return (
    <section className="birthday-gallery" aria-labelledby="birthday-gallery-title">
      <div className="birthday-gallery-heading"><span className="eyebrow">Personalized birthday keepsakes</span><h2 id="birthday-gallery-title">Make their name the gift.</h2><p>Each sturdy freestanding design pairs a raised initial and name with a cute animal accent. Choose a boy or girl sample to request your own.</p></div>
      <div className="birthday-gallery-filter-row"><span className="birthday-gallery-filter-label">Browse by name</span><div className="birthday-gallery-filters" role="group" aria-label="Filter birthday name examples">{[
        { label: 'All names', value: 'All', count: birthdayGiftSamples.length },
        { label: 'Boy names', value: 'Boy', count: birthdayGiftSamples.filter((sample) => sample.gender === 'Boy').length },
        { label: 'Girl names', value: 'Girl', count: birthdayGiftSamples.filter((sample) => sample.gender === 'Girl').length },
      ].map((option) => <button key={option.value} type="button" className={filter === option.value ? 'active' : ''} aria-pressed={filter === option.value} onClick={() => setFilter(option.value)}><span>{option.label}</span><small>{option.count}</small></button>)}</div></div>
      <div className="birthday-gallery-grid">{visibleSamples.map((sample) => <article className="birthday-sample-card" key={sample.name}>
        <img src={sample.image} alt={`Physical 3D printed birthday keepsake for ${sample.name}, with a large ${sample.initial} and a cute ${sample.animal} accent`} loading="lazy" />
        <div className="birthday-sample-copy"><span>{sample.gender} · {sample.animal} accent</span><h3>{sample.name}’s keepsake</h3><p>{sample.detail}</p><button type="button" className="category-option-button" onClick={() => onOrder({ category: item.title, option: `${sample.name} · ${sample.animal} name keepsake`, order: item.order })}>Choose this name <Arrow /></button></div>
      </article>)}</div>
    </section>
  )
}
function DevotionalFramesGallery({ item, onOrder }) {
  const frames = [
    { title: 'Hanuman Ji', image: '/images/catalog/devotional-hanuman-frame.png', alt: 'Framed devotional art with a raised 3D Hanuman figure against a crimson mandala background', detail: 'A strong, reverent Hanuman figure raised from a rich red and gold backdrop.' },
    { title: 'Lord Ram', image: '/images/catalog/devotional-ram-frame.png', alt: 'Framed devotional art with a raised 3D Lord Ram figure against a teal temple and forest background', detail: 'A serene Lord Ram figure with bow, set against a temple and forest scene.' },
    { title: 'Lord Ganesha', image: '/images/catalog/devotional-ganesha-frame.png', alt: 'Framed devotional art with a raised 3D Ganesha figure against a burgundy floral mandala background', detail: 'A gentle Ganesha figure paired with a warm floral mandala backdrop.' },
  ]

  return (
    <section className="devotional-gallery" aria-labelledby="devotional-gallery-title">
      <div className="devotional-gallery-heading"><span className="eyebrow">Devotional wall art</span><h2 id="devotional-gallery-title">A sacred scene in 3D.</h2><p>Each design pairs a printed devotional backdrop with a dimensional figure mounted in front, bringing depth and color to a framed display.</p></div>
      <div className="devotional-frame-grid">{frames.map((frame) => <article className="devotional-frame-card" key={frame.title}>
        <img src={frame.image} alt={frame.alt} loading="lazy" />
        <div className="devotional-frame-copy"><span>Raised 3D figure · framed art</span><h3>{frame.title}</h3><p>{frame.detail}</p><button type="button" className="category-option-button" onClick={() => onOrder({ category: item.title, option: `${frame.title} framed devotional art`, order: item.order })}>Request this frame <Arrow /></button></div>
      </article>)}</div>
    </section>
  )
}

function IslamicFramesGallery({ item, onOrder }) {
  const frames = [
    { title: 'Crescent & Mosque', image: '/images/catalog/islamic-crescent-mosque-physical.png', alt: 'Framed Islamic-inspired art with a raised gold crescent and mosque relief on teal geometric wallpaper', detail: 'A warm gold crescent and mosque relief mounted over a deep teal printed geometric background.' },
    { title: 'Kaaba Relief', image: '/images/catalog/islamic-kaaba-physical.png', alt: 'Framed Islamic-inspired art with a raised black and gold Kaaba relief on emerald arabesque wallpaper', detail: 'A dimensional black and gold Kaaba form set in front of printed emerald and ivory arabesque wallpaper.' },
    { title: 'Geometric Medallion', image: '/images/catalog/islamic-geometric-physical.png', alt: 'Framed Islamic geometric art with a layered green and gold medallion on a printed wallpaper background', detail: 'A layered eight-point medallion mounted in front of a coordinating geometric printed background.' },
  ]

  return (
    <section className="islamic-gallery" aria-labelledby="islamic-gallery-title">
      <div className="islamic-gallery-heading"><span className="eyebrow">Islamic-inspired wall art</span><h2 id="islamic-gallery-title">Printed background. Raised 3D art.</h2><p>Each framed piece combines a printed wallpaper-style panel with a separate dimensional PLA relief. The raised artwork is designed as a physical 3D print for the Bambu Lab A1.</p></div>
      <div className="islamic-frame-grid">{frames.map((frame) => <article className="islamic-frame-card" key={frame.title}>
        <img src={frame.image} alt={frame.alt} loading="lazy" />
        <div className="islamic-frame-copy"><span>Printed wallpaper · raised 3D relief</span><h3>{frame.title}</h3><p>{frame.detail}</p><button type="button" className="category-option-button" onClick={() => onOrder({ category: item.title, option: `${frame.title} framed Islamic art`, order: item.order })}>Request this frame <Arrow /></button></div>
      </article>)}</div>
    </section>
  )
}

function CoupleMiniaturesGallery({ item, onOrder }) {
  const samples = [
    { title: 'Wedding couple', image: '/images/catalog/couple-miniature-wedding.png', alt: 'A physical FDM-printed wedding couple miniature with visible PLA layer lines on a round base', detail: 'A simple wedding pose in sturdy, three-color printed parts.' },
    { title: 'Everyday couple', image: '/images/catalog/couple-miniature-casual.png', alt: 'A physical FDM-printed casual couple miniature with visible PLA layer lines on a display base', detail: 'A relaxed side-by-side pose with broad, printable clothing shapes.' },
    { title: 'Anniversary keepsake', image: '/images/catalog/couple-miniature-anniversary.png', alt: 'A physical FDM-printed anniversary couple miniature with visible PLA layer lines on a round base', detail: 'A close pose designed as a small, stable keepsake figure.' },
  ]

  return (
    <section className="couple-gallery" aria-labelledby="couple-gallery-title">
      <div className="couple-gallery-heading"><span className="eyebrow">Photo to keepsake</span><h2 id="couple-gallery-title">Your photo, made miniature.</h2><p>Send a clear couple photo and we’ll turn the pose, outfits, and colors into a simplified 3D miniature. We’ll share the design for approval before printing.</p></div>
      <div className="couple-gallery-grid">{samples.map((sample) => <article className="couple-sample-card" key={sample.title}>
        <img src={sample.image} alt={sample.alt} loading="lazy" />
        <div className="couple-sample-copy"><span>FDM printed · up to 3 filament colors</span><h3>{sample.title}</h3><p>{sample.detail}</p><button type="button" className="category-option-button" onClick={() => onOrder({ category: item.title, option: `${sample.title} from photo`, order: item.order })}>Start with this style <Arrow /></button></div>
      </article>)}</div>
    </section>
  )
}

function WallArtGallery({ item, onOrder }) {
  const designs = [
    { title: 'Modular Wave Frame', image: '/images/catalog/wall-art-modular-wave.png', alt: 'Framed original modular wall art assembled from separately printed curved PLA pieces, with visible FDM layer lines', detail: 'Flowing printed components arranged by hand inside a simple shadow frame.' },
    { title: 'Geometric Wall Tiles', image: '/images/catalog/wall-art-geometric-tiles.png', alt: 'Six interlocking 3D-printed geometric relief tiles mounted on a wall with visible layer texture', detail: 'Small relief tiles combine into a larger wall design in your chosen colors.' },
    { title: 'Botanical Relief', image: '/images/catalog/wall-art-botanical-relief.png', alt: 'Layered 3D-printed botanical wall panel with raised leaves and visible FDM print texture', detail: 'Broad raised leaf shapes add depth to a flat printed backing panel.' },
  ]

  return (
    <section className="wall-art-gallery" aria-labelledby="wall-art-gallery-title">
      <div className="wall-art-gallery-heading"><span className="eyebrow">Original wall pieces</span><h2 id="wall-art-gallery-title">Add dimension to your wall.</h2><p>Choose modular pieces, interlocking tiles, or a layered relief. Larger designs can be split into sections that fit the printer, then assembled and mounted after printing.</p></div>
      <div className="wall-art-grid">{designs.map((design) => <article className="wall-art-card" key={design.title}>
        <img src={design.image} alt={design.alt} loading="lazy" />
        <div className="wall-art-card-copy"><span>FDM printed · up to 3 colors</span><h3>{design.title}</h3><p>{design.detail}</p><button type="button" className="category-option-button" onClick={() => onOrder({ category: item.title, option: design.title, order: item.order })}>Request this style <Arrow /></button></div>
      </article>)}</div>
    </section>
  )
}

function CategoryDetailPage({ category, onBack, onOrder }) {
  const item = products.find((product) => product.kind === category) || products[0]
  if (['miniatures', 'characters', 'creatures'].includes(item.kind)) {
    return <ToyCategoryPage category={item.kind} onBack={onBack} onOrder={(details) => onOrder({ ...details, order: item.order })} />
  }
  return <ProductCategoryDetailPage item={item} onBack={onBack} onOrder={onOrder} />
}
function ReviewsSection() {
  const [sort, setSort] = useState('newest')
  const [showAll, setShowAll] = useState(false)
  const reviews = [
    { name: 'Aarav Deshmukh', city: 'Pune', rating: 5, date: '2026-11-20', title: 'Lovely finish and thoughtful details', text: 'The custom piece looked neat, the color was lovely, and the whole process felt easy.' },
    { name: 'Meera Patil', city: 'Mumbai', rating: 4, date: '2026-10-12', title: 'A personal gift that felt special', text: 'I shared a simple idea and the final print turned it into a thoughtful little gift.' },
    { name: 'Rohan Wankhede', city: 'Nagpur', rating: 5, date: '2026-09-08', title: 'Useful and made just for my setup', text: 'The stand fit my device well and the design was checked with me before printing.' },
    { name: 'Isha Kulkarni', city: 'Nashik', rating: 4, date: '2026-08-21', title: 'Clear updates from start to finish', text: 'I liked seeing the options first and getting a quote before the print was made.' },
    { name: 'Siddharth Jadhav', city: 'Kolhapur', rating: 5, date: '2026-07-11', title: 'A fun desk companion', text: 'The little figure came out clean and the color choice made it feel personal.' },
    { name: 'Priya More', city: 'Thane', rating: 3, date: '2026-04-03', title: 'Good custom gift idea', text: 'The frame was a sweet gift. I appreciated being able to discuss the size first.' },
    { name: 'Kabir Shaikh', city: 'Chhatrapati Sambhajinagar', rating: 5, date: '2026-02-16', title: 'Helpful with a one-off request', text: 'They helped shape my rough idea into something practical and easy to display.' },
    { name: 'Neha Pawar', city: 'Solapur', rating: 4, date: '2025-12-09', title: 'Nice finish for a small batch', text: 'The pieces were consistent and the color options were easy to understand.' },
  ]
  const sortedReviews = [...reviews].sort((a, b) => {
    const dateOrder = new Date(b.date) - new Date(a.date)
    if (sort === 'oldest') return -dateOrder
    if (sort === 'highest') return b.rating - a.rating || dateOrder
    if (sort === 'lowest') return a.rating - b.rating || dateOrder
    return dateOrder
  })
  const visibleReviews = showAll ? sortedReviews : sortedReviews.slice(0, 4)

  return (
    <section className="reviews-section section" id="reviews" aria-labelledby="reviews-title">
      <div className="reviews-heading"><div><span className="eyebrow">A little love from around Maharashtra</span><h2 id="reviews-title">Customer reviews.</h2></div><label className="review-sort">Sort by<select value={sort} onChange={(event) => { setSort(event.target.value); setShowAll(false) }}><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="highest">Highest rated</option><option value="lowest">Lowest rated</option></select></label></div>
      <p className="review-sample-note">Preview content only: names, locations, and review text below are sample placeholders, not verified customer reviews. Replace them with real, permissioned feedback before launch.</p>
      <div className="review-grid">{visibleReviews.map((review) => <article className="review-card" key={review.name}>
        <div className="review-card-top"><span className="review-stars" aria-label={`${review.rating} out of 5 stars`}>{'★'.repeat(review.rating)}<span>{'★'.repeat(5 - review.rating)}</span></span><time dateTime={review.date}>{new Date(`${review.date}T12:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</time></div>
        <h3>{review.title}</h3><p>{review.text}</p>
        <div className="review-author"><span className="review-avatar" aria-hidden="true">{review.name.charAt(0)}</span><span><b>{review.name}</b><small>{review.city}, Maharashtra · Sample reviewer</small></span></div>
      </article>)}</div>
      {reviews.length > 4 && <button type="button" className="review-more-button" onClick={() => setShowAll((current) => !current)}>{showAll ? 'Show fewer reviews' : 'Show more reviews'} <span>{showAll ? '↑' : '↓'}</span></button>}
    </section>
  )
}
function App() {
  const [birthdayFeature] = useState(() => Math.floor(Math.random() * birthdayGiftSamples.length))
  const [menuOpen, setMenuOpen] = useState(false)
  const [design, setDesign] = useState(null)
  const [selectedItem, setSelectedItem] = useState('Custom keychain')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [categoryOrderDetails, setCategoryOrderDetails] = useState(null)
  useEffect(() => {
    const syncCategory = () => { const kind = window.location.hash.match(/^#category\/([a-z-]+)$/)?.[1] || ''; setSelectedCategory(products.some((item) => item.kind === kind) ? kind : '') }
    syncCategory()
    window.addEventListener('hashchange', syncCategory)
    return () => window.removeEventListener('hashchange', syncCategory)
  }, [])
  const openCategory = (kind) => { window.location.hash = `category/${kind}`; setSelectedCategory(kind); window.scrollTo(0, 0) }
  const returnToCatalog = () => { window.location.hash = 'prints'; setSelectedCategory(''); window.scrollTo(0, 0) }
  const jumpToResult = (entry) => {
    if (entry.target.startsWith('category/')) { openCategory(entry.target.slice('category/'.length)); return }
    setSelectedCategory('')
    window.location.hash = entry.target
    window.setTimeout(() => document.getElementById(entry.target)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80)
  }
  const orderCategory = (details) => { setCategoryOrderDetails(details); setSelectedItem(details.order); window.location.hash = 'order'; window.setTimeout(() => document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' }), 100) }
  return (
    <>
      <header className="site-header" id="top">
        <div className="header-inner"><Mark /><HeaderSearch onSelect={jumpToResult} />
          <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}><span/><span/></button>
          <nav className={menuOpen ? 'nav-open' : ''} aria-label="Main navigation" onClick={() => setMenuOpen(false)}><a href="#prints">What we print</a><a href="#custom-studio">Custom studio</a><a href="#how-it-works">How it works</a><a href="#studio">Our studio</a><a href="#faq">FAQ</a><a className="nav-order" href="#order">Start an order <Arrow /></a></nav>
        </div>
      </header>
      <div className="sample-notice"><b>Sample site data</b><span>Prices, turnaround, materials, and policy text are examples. Replace with your real business details before launch. Product and workshop images are illustrative.</span></div>
      <main>
        {selectedCategory ? <CategoryDetailPage category={selectedCategory} onBack={returnToCatalog} onOrder={orderCategory} /> : <>
        <section className="hero">
          <div className="hero-image" role="img" aria-label="Custom 3D printed nameplate, keychain, phone stand and desk accessories" />
          <div className="hero-wash" />
          <div className="hero-inner"><div className="hero-copy"><span className="eyebrow"><span className="eyebrow-dot"/> YOUR IDEA, MADE REAL</span><h1>Small ideas.<br/><em>Made tangible.</em></h1><p>Custom 3D prints for thoughtful gifts, everyday fixes, and all the lovely little things in between.</p><div className="hero-actions"><a className="button button-dark" href="#prints">See what we make <Arrow /></a><a className="text-link" href="#custom-studio">Make it personal <span>↗</span></a></div><div className="hero-note"><span className="tiny-spark">✳</span> Designed with you. Printed with care.</div></div></div>
          <div className="hero-index"><span>01</span><i/>MADE WITH YOU, IN EVERY LAYER</div>
        </section>
        <section className="section products-section" id="prints">
          <div className="section-heading"><div><span className="eyebrow">Ideas for your next print</span><h2>From useful to delightful.</h2></div><a className="text-link section-link" href="#order">Have something else in mind? <span>↗</span></a></div>
          <p className="catalog-intro">We make custom FDM prints on a Bambu Lab 3D printer, from personalized gifts to practical everyday pieces. These product images are illustrative concepts; your design, size, material, and printability are confirmed with your quote.</p>
          <div className="product-grid">{products.map((item) => { const sample = birthdayGiftSamples[birthdayFeature]; const cardItem = item.kind === 'birthday' ? { ...item, image: sample.image, alt: `Personalized birthday nameplate for ${sample.name} with a ${sample.animal} accent` } : item; return <ProductCard key={item.kind} item={cardItem} onOpenCategory={openCategory} /> })}</div>
          <p className="catalog-photo-note">Product images are illustrative concepts, not photos of BanaDo 3D customer work. Print size, material, fit, and design rights are reviewed before accepting an order.</p>
          <div className="price-note"><span className="price-note-mark">₹</span><p><b>Clear quote before we print.</b> Sample starting prices only; your quote reflects size, material, print time, finish, design work, and quantity.</p><a href="#order">Ask for a quote <Arrow /></a></div>
        </section>
        <CustomStudio onSave={setDesign} />
        <section className="service-info section" id="delivery" aria-label="Sample materials and delivery details">
          <div className="service-card"><span className="service-kicker">SAMPLE MATERIAL</span><b>PLA filament</b><p>A popular choice for decorative and desk items. We’ll confirm material suitability for each request.</p></div>
          <div className="service-card"><span className="service-kicker">SAMPLE TIMING</span><b>3–5 business days</b><p>Example production estimate after you approve the design; delivery time is additional.</p></div>
          <div className="service-card"><span className="service-kicker">SAMPLE DELIVERY</span><b>Pickup or shipping</b><p>Availability and delivery cost are confirmed with your quote and destination.</p></div>
        </section>
        <section className="how-section" id="how-it-works"><div className="how-inner"><div className="how-heading"><span className="eyebrow">Easy as one, two, three</span><h2>From “what if”<br/>to <em>in your hands.</em></h2></div><div className="steps"><article className="step"><span className="step-number">01</span><div><h3>Tell us your idea</h3><p>Pick a starting point or share a custom request. Add names, colors, sizes, and little details.</p></div><span className="step-arrow">↘</span></article><article className="step"><span className="step-number">02</span><div><h3>We’ll work it out</h3><p>We’ll check in about the design, timing, and cost. We only print once you’re happy with the plan.</p></div><span className="step-arrow">↘</span></article><article className="step"><span className="step-number">03</span><div><h3>Made, packed, yours</h3><p>Your piece is printed in our studio, checked by hand, and packed up for pickup or delivery.</p></div><span className="step-arrow">✳</span></article></div></div></section>
        <section className="studio-section section" id="studio">
          <figure className="studio-figure"><img src="/images/studio-process-concept.png" alt="Illustrative concept image of a desktop 3D printer making a small printed part"/><figcaption>Illustrative workshop concept image · replace with a photo of your real printer and work.</figcaption></figure>
          <div className="studio-copy"><span className="eyebrow">A small studio, thoughtful prints</span><h2>Made carefully,<br/><em>one layer at a time.</em></h2><p>We review each request, confirm the design and quote with you, then print after you approve the plan. The examples on this page are sample visuals until we add photos of your real products and process.</p><div className="studio-values"><span>01 <b>Discuss</b></span><span>02 <b>Approve</b></span><span>03 <b>Print</b></span></div><a className="text-link" href="#order">Tell us what you’re making <span>↗</span></a></div>
        </section>
        <ReviewsSection />
        <section className="faq-section section" id="faq"><div className="faq-heading"><span className="eyebrow">A few useful answers</span><h2>Before you order.</h2><p>These are sample answers for the preview site. Update the materials, times, and policies to match how your studio works.</p></div><div className="faq-list">{faqItems.map((item) => <details className="faq-item" key={item.q}><summary>{item.q}<span>+</span></summary><p>{item.a}</p></details>)}</div></section>
        <OrderSection design={design} selectedItem={selectedItem} onItemChange={setSelectedItem} categoryDetails={categoryOrderDetails} onClearCategoryDetails={() => setCategoryOrderDetails(null)} />
        <section className="end-note"><span>✳</span><p>Small-batch · made to order · shipped with care</p><span>✳</span></section>
        </>}
      </main>
      <footer className="site-footer"><div className="footer-main"><Mark light /><div className="footer-message"><span className="eyebrow">A good idea looks good on you.</span><a href="#order">Let’s make something.<Arrow /></a></div><div className="footer-contact"><span>HAVE A QUESTION?</span><a href={`mailto:${ORDER_EMAIL}`}>{ORDER_EMAIL} <Arrow diagonal /></a><small>Sample contact · replace before launch</small></div></div><div className="footer-bottom"><span>© 2026 BanaDo 3D · Sample site</span><span>Thoughtfully made, one layer at a time.</span><a href="#top">Back to top ↑</a></div></footer>
    </>
  )
}

export default App