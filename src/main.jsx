import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Menu, X, ArrowUpRight, ArrowRight, Globe2, Leaf, ShieldCheck, PackageCheck, Mail, Phone, MapPin, MessageCircle, Download, FlaskConical } from 'lucide-react';
import { company } from './config/company.js';
import { products } from './data/products.js';
import './style.css';

const productOptions = products.map((p) => ({ value: p.slug, label: p.name }));
const registrations = [
  ['IEC', company.registrations.iec], ['Spices Board CRES', company.registrations.spicesBoardCres],
  ['FSSAI', company.registrations.fssai], ['GST', company.registrations.gst],
].filter(([, value]) => value);

function Logo() {
  return <a className="brand" href="/#home" aria-label="UniZem International home">
    <span className="brand-mark"><Globe2 size={29} strokeWidth={1.8}/><span className="brand-leaf"><Leaf size={13}/></span></span>
    <span className="brand-copy"><strong>Uni<span>Zem</span></strong><small>INTERNATIONAL</small></span>
  </a>;
}
function RegistrationList({ compact = false }) {
  if (!registrations.length) return null;
  return <div className={compact ? 'registration-list compact' : 'registration-list'} aria-label="Company registrations">
    {registrations.map(([label, value]) => <span key={label}><strong>{label}:</strong> {value}</span>)}
  </div>;
}
function ImagePlaceholder({ label, caption, alt, className = '' }) {
  return <figure className={`image-placeholder ${className}`} role="img" aria-label={alt || label}>
    <div className="placeholder-art"><Leaf size={34}/><span>IMAGE PLACEHOLDER</span><small>{label}</small></div>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>;
}
function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <>
    <div className="topline"><div className="container top-inner"><span>Indian red chilli and spices for wholesale buyers</span><span className="top-right"><Globe2 size={14}/> India · UAE · Middle East</span></div></div>
    <header className="header"><div className="container nav-wrap"><Logo/><button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="primary-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X/> : <Menu/>}</button><nav id="primary-navigation" className={open ? 'nav open' : 'nav'} aria-label="Main navigation"><a href="/#home" onClick={close}>Home</a><a href="/#about" onClick={close}>About us</a><a href="/#products" onClick={close}>Products</a><a href="/#trade" onClick={close}>How we work</a><a href="/#quality" onClick={close}>Quality & testing</a><a href="/#contact" className="nav-cta" onClick={close}>Request a quote <ArrowUpRight size={16}/></a></nav></div></header>
  </>;
}
function Footer() {
  return <footer className="footer"><div className="container footer-main"><div><Logo/><p className="footer-about">India-based supplier focused on red chilli and spices for importers and distributors in the UAE and Middle East.</p></div><div><h4>Explore</h4><a href="/#about">About us</a><a href="/#products">Products</a><a href="/#trade">How we work</a><a href="/#quality">Quality & testing</a></div><div><h4>Get in touch</h4><a href="/#contact">Request a quote</a>{company.email && <a href={`mailto:${company.email}`}>{company.email}</a>}{company.phone && <a href={`tel:${company.phone}`}>{company.phone}</a>}<a href="/privacy">Privacy policy</a></div><div className="footer-cta"><span>REGISTRATIONS</span><RegistrationList compact/><span>TRADE ENQUIRIES</span><a href="/#contact">Contact UniZem <ArrowUpRight size={17}/></a>{company.registeredAddress && <p className="footer-address">{company.registeredAddress}</p>}</div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} UniZem International. All rights reserved.</span><span>Import · Export · Red chilli & spices</span></div></footer>;
}
function EnquiryForm({ initialProduct = '' }) {
  const [product, setProduct] = useState(initialProduct);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  useEffect(() => setProduct(initialProduct), [initialProduct]);
  async function submit(event) {
    event.preventDefault(); setError('');
    const form = event.currentTarget;
    if (form.website.value) return; // Honeypot: silently ignore automated submissions.
    if (!form.reportValidity()) return;
    if (!company.formEndpoint) { setStatus('error'); setError('The enquiry form is not connected yet. Please configure the form endpoint in src/config/company.js.'); return; }
    setStatus('sending');
    try {
      const data = new FormData(form);
      const response = await fetch(company.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('The enquiry could not be sent. Please try again or contact us directly.');
      setStatus('success'); form.reset(); setProduct('');
    } catch (err) { setStatus('error'); setError(err.message || 'Something went wrong. Please try again.'); }
  }
  return <form className="enquiry-form" onSubmit={submit}>
    <h3>Request a quote</h3><p>Share your buying requirement and preferred specifications.</p>
    <div className="form-row"><label>Full name<input name="fullName" autoComplete="name" required minLength="2" placeholder="Your full name"/></label><label>Company<input name="company" autoComplete="organization" required placeholder="Company name"/></label></div>
    <div className="form-row"><label>Business email<input name="email" type="email" autoComplete="email" required placeholder="name@company.com"/></label><label>Country<input name="country" autoComplete="country-name" required placeholder="e.g. United Arab Emirates"/></label></div>
    <label>Product / variety<select name="product" value={product} onChange={e => setProduct(e.target.value)} required><option value="">Select a product</option>{productOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}</select></label>
    <div className="form-row"><label>Quantity (MT)<input name="quantityMT" type="number" min="0.1" step="0.1" required placeholder="e.g. 5"/></label><label>Destination port<input name="destinationPort" required placeholder="e.g. Jebel Ali, UAE"/></label></div>
    <label>Requirement message<textarea name="message" rows="4" required minLength="10" placeholder="Tell us about quality, packing, shipment timing and any specifications..."/></label>
    <label className="honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex="-1" autoComplete="off"/></label>
    {/* Optional reCAPTCHA can be mounted here when a site key and server-side verification are configured. */}
    <button className="btn btn-blue" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send enquiry'} <ArrowRight size={17}/></button>
    {status === 'success' && <p className="form-success" role="status">Thanks, we'll reply within one business day.</p>}
    {status === 'error' && <p className="form-error" role="alert">{error}</p>}
    <p className="form-privacy">By submitting, you agree to our <a href="/privacy">Privacy Policy</a>.</p>
  </form>;
}
function ProductCard({ product }) {
  return <article className="product-card"><a className="product-image-link" href={`/products/${product.slug}`} aria-label={`View ${product.name} details`}><ImagePlaceholder label={product.imageLabel} alt={product.imageLabel} className="product-image"/></a><div className="product-info"><small>INDIAN CHILLI & SPICES</small><h3>{product.name}</h3><p>{product.short}</p><div className="product-actions"><a href={`/products/${product.slug}`}>View specifications <ArrowUpRight size={16}/></a><a href={`/#contact`} onClick={() => { sessionStorage.setItem('unizem-product', product.slug); }}>Enquire now <ArrowUpRight size={16}/></a></div></div></article>;
}
function HomePage() {
  const [prefill, setPrefill] = useState('');
  useEffect(() => { const syncProduct = () => { const fromSession = sessionStorage.getItem('unizem-product'); const fromUrl = new URLSearchParams(window.location.hash.split('?')[1] || '').get('product'); const value = fromUrl || fromSession || ''; if (value) { setPrefill(value); sessionStorage.removeItem('unizem-product'); } }; syncProduct(); window.addEventListener('hashchange', syncProduct); return () => window.removeEventListener('hashchange', syncProduct); }, []);
  return <>
    <main>
      <section className="hero" id="home"><div className="hero-image" role="img" aria-label="Dried Indian red chillies and spices"/><div className="hero-shade"/><div className="container hero-content"><div className="eyebrow light"><span/> INDIA-TO-MIDDLE EAST SPICE TRADE</div><h1>Indian red chilli and spices for the UAE and Middle East.</h1><p>Teja, Byadgi and 334/S4 chilli, lab-tested before every shipment.</p><div className="hero-actions"><a className="btn btn-gold" href="#contact">Request a quote <ArrowRight size={17}/></a></div><div className="hero-tagline">Rooted in quality. Connected to the world.</div></div></section>
      <section className="trust-strip"><div className="container trust-grid"><div><span className="trust-icon"><Leaf/></span><p><strong>India-origin chilli</strong><small>Teja, Byadgi and 334/S4</small></p></div><div><span className="trust-icon"><Globe2/></span><p><strong>Buyer focus</strong><small>UAE and Middle East</small></p></div><div><span className="trust-icon"><FlaskConical/></span><p><strong>Pre-dispatch testing</strong><small>Reports shared with buyers</small></p></div><div><span className="trust-icon"><PackageCheck/></span><p><strong>Trade specifications</strong><small>Discussed before order</small></p></div></div></section>
      {registrations.length > 0 && <section className="hero-registrations"><div className="container"><h2>Company registrations</h2><RegistrationList/></div></section>}
      <section className="section about" id="about"><div className="container about-grid"><div className="about-gallery"><ImagePlaceholder label="Founders photo" caption="Founders of UniZem International" alt="Placeholder for a photograph of the UniZem International founders"/><ImagePlaceholder label="Sourcing visit" caption="Sourcing visit — [LOCATION]" alt="Placeholder for a photograph from a chilli sourcing visit"/><ImagePlaceholder label="Product close-up" caption="Indian red chilli — product close-up" alt="Placeholder for a close-up photograph of Indian red chilli"/></div><div className="about-copy"><div className="eyebrow"><span/> ABOUT UNIZEM</div><h2>Indian chilli sourcing for <em>regional buyers.</em></h2><p className="lead">UniZem International is an India-based export business focused on Indian red chilli and spices for importers and distributors in the UAE and Middle East.</p><p>We work to understand buyer requirements for variety, colour, pungency, moisture, packing and destination. Product specifications and shipment terms are confirmed with the buyer before an order is accepted.</p><div className="founders"><div><strong>[Inzemam]</strong><span>[Founder]</span></div><div><strong>[Khizar]</strong><span>[Co-Founder]</span></div></div></div></div></section>
      <section className="section products-section" id="products"><div className="container"><div className="section-head"><div><div className="eyebrow"><span/> OUR PRODUCTS</div><h2>Indian red chilli.<br/><em>Buyer-ready specifications.</em></h2></div><p>Product specifications, packing and order quantities are confirmed against each buyer enquiry.</p></div><div className="product-grid">{products.map(p => <ProductCard key={p.slug} product={p}/>)}</div><div className="also-available"><strong>Also available on request</strong><span>Rice</span><span>Pulses</span><span>Oilseeds</span></div></div></section>
      <section className="trade-section" id="trade"><div className="container trade-grid"><div><div className="eyebrow light"><span/> HOW WE WORK</div><h2>A clear process from enquiry to <em>shipment.</em></h2><p>From understanding your requirement to coordinating with sourcing and logistics partners, we aim to make every conversation clear and every step considered.</p><a href="#contact" className="btn btn-white">Discuss your requirement <ArrowRight size={17}/></a></div><div className="trade-steps"><div className="step"><span>01</span><div><h3>Understand</h3><p>We learn about your product, quality and volume requirements.</p></div></div><div className="step"><span>02</span><div><h3>Source</h3><p>We work to identify suitable products and supply partners.</p></div></div><div className="step"><span>03</span><div><h3>Coordinate</h3><p>We discuss documentation, packaging and shipment requirements.</p></div></div><div className="step"><span>04</span><div><h3>Build the relationship</h3><p>We value transparent communication and long-term partnerships.</p></div></div></div></div></section>
      <section className="section quality-section" id="quality"><div className="container"><div className="section-head"><div><div className="eyebrow"><span/> QUALITY & TESTING</div><h2>Tested to the agreed<br/><em>buyer specification.</em></h2></div><p>Testing requirements and report availability are confirmed for each product lot before shipment.</p></div><div className="quality-grid"><article><span>01</span><h3>Sourcing</h3><p>Identify chilli lots against the buyer's requested variety, origin and product specification.</p></article><article><span>02</span><h3>Drying and sorting</h3><p>Coordinate drying, cleaning and sorting requirements for the selected product lot.</p></article><article><span>03</span><h3>Laboratory testing</h3><p>Arrange testing for aflatoxin, Sudan dyes and pesticide residues as agreed for the shipment.</p></article><article><span>04</span><h3>Report sharing</h3><p>Share available laboratory reports with the buyer for review before dispatch.</p></article></div><div className="report-link">{company.sampleLabReportUrl ? <a href={company.sampleLabReportUrl} target="_blank" rel="noreferrer"><Download size={17}/> Download sample lab report</a> : null}</div></div></section>
      <section className="contact-section" id="contact"><div className="container contact-grid"><div className="contact-copy"><div className="eyebrow light"><span/> TRADE ENQUIRIES</div><h2>Looking for Indian red chilli? <em>Request a quote.</em></h2><p>Send your product, quantity and destination details. We'll review the requirement and respond.</p><div className="contact-details">{company.email && <div><Mail/><span><small>EMAIL</small><strong>{company.email}</strong></span></div>}{company.phone && <div><Phone/><span><small>PHONE</small><strong>{company.phone}</strong></span></div>}{company.registeredAddress && <div><MapPin/><span><small>REGISTERED ADDRESS</small><strong>{company.registeredAddress}</strong></span></div>}{!company.email && !company.phone && !company.registeredAddress && <p className="contact-missing">Contact details will appear here once added in src/config/company.js.</p>}</div></div><EnquiryForm initialProduct={prefill}/></div></section>
    </main>
    <Footer/>
    {company.whatsappNumber && <a className="whatsapp-float" href={`https://wa.me/${company.whatsappNumber}?text=Hello%2C%20I%27m%20interested%20in%20your%20red%20chilli`} target="_blank" rel="noreferrer" aria-label="Chat with UniZem on WhatsApp"><MessageCircle size={23}/></a>}
  </>;
}
function ProductPage({ slug }) {
  const product = products.find(p => p.slug === slug);
  if (!product) return <><Header/><main className="simple-page"><h1>Product not found</h1><a href="/#products">Back to products</a></main><Footer/></>;
  return <><Header/><main className="product-detail"><div className="container"><a className="back-link" href="/#products">← Back to products</a><div className="eyebrow"><span/> PRODUCT SPECIFICATION</div><h1>{product.name}</h1><p className="detail-intro">{product.short}</p><div className="detail-grid"><div><h2>Product overview</h2><dl className="overview-list"><div><dt>Variety</dt><dd>{product.variety}</dd></div><div><dt>Origin</dt><dd>{product.origin}</dd></div><div><dt>HS code</dt><dd>{product.hsCode}</dd></div></dl><h2>Specifications</h2><table className="spec-table"><tbody>{Object.entries(product.specs).map(([k,v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table></div><aside className="detail-aside"><h2>Trade & packing</h2><dl className="overview-list"><div><dt>Packing options</dt><dd>{product.packing}</dd></div><div><dt>Container capacity</dt><dd>{product.capacity}</dd></div><div><dt>MOQ</dt><dd>{product.moq}</dd></div><div><dt>Shipping terms</dt><dd>{product.terms}</dd></div><div><dt>Ports</dt><dd>{product.ports}</dd></div></dl><a className="btn btn-blue full-btn" href={`/#contact`} onClick={() => sessionStorage.setItem('unizem-product', product.slug)}>Enquire now <ArrowRight size={17}/></a><a className="download-spec" href={`/docs/${product.slug}.pdf`}><Download size={17}/> Download spec sheet</a></aside></div></div></main><Footer/></>;
}
function PrivacyPage() {
  return <><Header/><main className="privacy-page container"><div className="eyebrow"><span/> LEGAL</div><h1>Privacy Policy</h1><p className="legal-review">DRAFT — FOR LEGAL REVIEW BEFORE PUBLICATION</p><p>UniZem International (“we”, “us”) respects the privacy of people who contact us through this website. This draft explains the information we may collect when you submit a business enquiry.</p><h2>Information we collect</h2><p>We may collect your name, company, business email, country, product interest, quantity, destination port and message that you choose to provide.</p><h2>How we use information</h2><p>We use enquiry details to respond to business requests, assess product requirements and communicate about potential orders. We do not sell enquiry information.</p><h2>Sharing and retention</h2><p>Information may be shared with service providers who help operate our website or handle enquiries, and where required by law. We retain enquiry information only as long as reasonably needed for business or legal purposes.</p><h2>Contact and updates</h2><p>For privacy questions or requests, contact [PRIVACY CONTACT EMAIL]. This policy must be reviewed and updated with the company's actual practices and applicable legal requirements before publication.</p></main><Footer/></>;
}
function AppRouter() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  useEffect(() => {
    const isProduct = path.startsWith('/products/');
    const product = products.find(p => p.slug === path.split('/')[2]);
    const title = path === '/privacy' ? 'Privacy Policy | UniZem International' : isProduct && product ? `${product.name} Supplier India | UniZem International` : 'Red Chilli Exporter India | Teja Chilli Supplier | UniZem International';
    const description = path === '/privacy' ? 'Privacy policy for UniZem International website enquiries.' : 'Indian red chilli exporter India supplying Teja chilli, Byadgi chilli and red chilli powder for UAE and Middle East importers.';
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
  }, [path]);
  if (path === '/privacy') return <PrivacyPage/>;
  if (path.startsWith('/products/')) return <ProductPage slug={path.split('/')[2]}/>;
  return <><Header/><HomePage/></>;
}

// Arabic-language localisation can be added later with an RTL layout and translated content.
createRoot(document.getElementById('root')).render(<React.StrictMode><AppRouter/></React.StrictMode>);
