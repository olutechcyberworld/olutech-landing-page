import Image from "next/image";
import { MotionEffects } from "./motion-effects";
import { FlipCard, ServiceFinder, SiteNav, Typewriter } from "./interactive";

const WHATSAPP_NUMBER = "2347015594518";
const WHATSAPP_DISPLAY = "+234 701 559 4518";
const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Olutech, I need help with ")}`;

const typedPhrases = ["everyday digital tasks.", "research assistant services.", "engineering and IoT builds."];

type IconName = "cafe" | "research" | "lab";

function Icon({ name }: { name: IconName }) {
  const common = { width: 28, height: 28, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (name === "cafe")
    return (
      <svg {...common}>
        <path d="M6 3h8l4 4v14H6z" />
        <path d="M14 3v4h4" />
        <path d="M9 12h6M9 16h6" />
      </svg>
    );
  if (name === "research")
    return (
      <svg {...common}>
        <circle cx="10.5" cy="10.5" r="6" />
        <path d="m15 15 5 5" />
        <path d="M8 10.5h5M10.5 8v5" />
      </svg>
    );
  return (
    <svg {...common}>
      <rect x="7" y="7" width="10" height="10" rx="1.5" />
      <path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" />
    </svg>
  );
}

const services: {
  key: IconName;
  name: string;
  short: string;
  descriptor: string;
  lead: string;
  description: string;
  tags: string[];
  bestFor: string;
  href: string;
  action: string;
  comingSoon?: boolean;
}[] = [
  {
    key: "cafe",
    name: "Olutech e-Services Desk",
    short: "e-Services Desk",
    comingSoon: true,
    descriptor: "Registrations, results and documents",
    lead: "The cyber cafe, reimagined.",
    description: "A stress-free platform you can trust to handle your requests, with no need to walk into a cyber cafe.",
    tags: ["Results and registrations", "Print-ready documents", "CVs and digital help"],
    bestFor: "Students, job seekers and busy parents",
    href: "https://cafe.olutechworld.com",
    action: "Open the e-Services Desk"
  },
  {
    key: "research",
    name: "Olutech Digital Research Desk",
    short: "Digital Research Desk",
    comingSoon: true,
    descriptor: "Research Assistant Services",
    lead: "Research that holds up under questions.",
    description: "Support with referencing, similarity reports, manuscripts and project writing. The work stays yours. We help you make it stronger.",
    tags: ["Referencing and similarity", "Manuscript preparation", "Project feedback"],
    bestFor: "Undergraduates, postgraduates and early-career researchers",
    href: "https://research.olutechworld.com",
    action: "Open the Research Desk"
  },
  {
    key: "lab",
    name: "Olutech Digital Lab",
    short: "Digital Lab",
    descriptor: "Engineering & IoT Solutions",
    lead: "From idea to a working system.",
    description: "Support with embedded systems, electronics, IoT, prototyping and automation, plus debugging and documentation so your build can be understood.",
    tags: ["Embedded systems and IoT", "Prototyping and automation", "Debugging and documentation"],
    bestFor: "Final-year builders, makers, startups and small businesses",
    href: "https://lab.olutechworld.com",
    action: "Open the Digital Lab"
  }
];

const steps = [
  { title: "Choose a service", text: "Pick the platform that matches the job. Use the finder if you are unsure." },
  { title: "Describe the job", text: "Fill in a guided request. Google sign-in is asked for only where a service needs it." },
  { title: "Review and pay", text: "Read the scope and price. Pay by bank transfer. Work starts once we confirm the credit." },
  { title: "Collect your result", text: "Follow progress with your reference code, then collect your finished work by email or download." }
];

const standards = [
  { term: "Scope and price come first", detail: "A written scope, a price in naira and a delivery time before you pay. Official fees are shown separately from ours." },
  { term: "A reference code for every request", detail: "Quote it any time and we tell you where your request stands." },
  { term: "Staff, in your language", detail: "Ask in English, Yoruba, Hausa or Nigerian Pidgin. Our staff handle your files. We do not currently use AI tools to process them." },
  { term: "Payment by bank transfer", detail: "We confirm the credit in our account. We never ask for or store card details." },
  { term: "Your passwords stay with you", detail: "We never need your portal or banking passwords. Sensitive details go through a secure link, never WhatsApp or email." }
];

type TalkIcon = "badge" | "apart" | "download" | "refund";

const straightTalk: { icon: TalkIcon; term: string; detail: string }[] = [
  { icon: "badge", term: "Registered business", detail: "Registered with the Corporate Affairs Commission of Nigeria, BN 10065354." },
  { icon: "apart", term: "Independent", detail: "Not JAMB, WAEC, NECO, a school or a government body. We cannot promise admission, clearance or a score." },
  { icon: "download", term: "Save your copy", detail: "Delivered files are deleted on a short schedule. Download your work when it arrives." },
  { icon: "refund", term: "Simple refunds", detail: "Cancel before work starts and we refund you, less any reasonable cost already incurred." }
];

function TalkGlyph({ name }: { name: TalkIcon }) {
  const common = { width: 26, height: 26, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (name) {
    case "badge":
      return (<svg {...common}><path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></svg>);
    case "apart":
      return (<svg {...common}><circle cx="8" cy="12" r="4" /><circle cx="16" cy="12" r="4" /><path d="M12 6v12" strokeDasharray="2 3" /></svg>);
    case "download":
      return (<svg {...common}><path d="M12 4v11m0 0-4-4m4 4 4-4" /><path d="M5 19h14" /></svg>);
    default:
      return (<svg {...common}><path d="M4 12a8 8 0 1 1 3 6.2" /><path d="M4 18v-5h5" /></svg>);
  }
}

const faqs = [
  {
    q: "Which service should I start with?",
    a: "Choose the e-Services Desk for results, registrations, CVs and print-ready documents. It works online only, so we do not print on paper. Choose the Digital Research Desk for referencing, similarity reports, manuscripts and project support. Choose the Digital Lab when you need a system designed, built, fixed or documented. The e-Services Desk and the Research Desk are opening soon. The finder on this page can point you to the right one."
  },
  {
    q: "Do I need an account before I can use a service?",
    a: "Not always. Once a platform is open, you can browse it without signing in. Each service tells you before you begin whether a Google sign-in is needed for your request."
  },
  {
    q: "How fast is the e-Services Desk, and how do I get my work?",
    a: "Standard delivery is within 24 hours. Express costs extra and takes about 2 to 3 hours. Your work arrives by email, or you can download it from your dashboard. Our copies are deleted 7 to 14 days after delivery, so save yours."
  },
  {
    q: "How do payments work?",
    a: "You see the scope and price first. You then pay by bank transfer using the reference we give you and tell us the sender name, amount and time. We confirm the credit, and work begins after that. If a deposit is required, it is shown up front."
  },
  {
    q: "Is Olutech part of JAMB, WAEC, NECO or a government agency?",
    a: "No. Olutech DigitalHub is an independent private service provider. We do not issue or approve official documents, and we cannot guarantee an official outcome."
  },
  {
    q: "Can someone under 18 use Olutech?",
    a: "Yes, for most services, with a parent or guardian's consent. We email the parent or guardian a confirmation link and start only after they confirm. Government recruitment registration and NERD registration are not available to anyone under 18."
  },
  {
    q: "What happens to my files and personal data?",
    a: "Only the staff who need your information to complete your request can open it. We do not sell your data and we do not currently use AI tools to process your documents or drafts. Delivered files are deleted on a short schedule, so download your copy. The Privacy Notice has the full detail."
  },
  {
    q: "Who do I contact?",
    a: `Chat with us on WhatsApp at ${WHATSAPP_DISPLAY}, or use hello@olutechworld.com for new enquiries. Use support@olutechworld.com for an existing request, a payment or a delivery issue. Please never send passwords, banking details or identity numbers by WhatsApp or email.`
  }
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Olutech DigitalHub",
    legalName: "OLUTECH DIGITALHUB ENTERPRISES",
    url: "https://olutechworld.com",
    logo: "https://olutechworld.com/olutech-symbol.webp",
    email: "hello@olutechworld.com",
    telephone: "+2347015594518",
    contactPoint: [
      { "@type": "ContactPoint", contactType: "customer service", telephone: "+2347015594518", email: "support@olutechworld.com", areaServed: "NG", availableLanguage: ["English"] }
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "14B, Oke-fomon Area",
      addressLocality: "Ilorin",
      addressRegion: "Kwara State",
      addressCountry: "NG"
    },
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: service.name, description: service.description, ...(service.comingSoon ? {} : { url: service.href }) }
    }))
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a }
    }))
  }
];

const delay = (n: number) => ({ ["--d" as string]: `${n * 90}ms` });

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a className="skip-link" href="#main">Skip to main content</a>
      <MotionEffects />
      <noscript>
        <style>{`.flip-inner{transform:none!important}.face{grid-area:auto;backface-visibility:visible;-webkit-backface-visibility:visible;transform:none!important}.flip-inner{display:block}.face-front{border-radius:1.25rem 1.25rem 0 0}.face-back{border-radius:0 0 1.25rem 1.25rem}.flip-toggle,.flip-hint{display:none!important}`}</style>
      </noscript>

      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="#top" aria-label="Olutech DigitalHub, back to top">
            <Image src="/olutech-wordmark.webp" alt="" width={360} height={210} priority />
            <span className="brand-label">DigitalHub</span>
          </a>
          <SiteNav />
          <a className="button header-cta" href="#find-your-service">Choose a service</a>
        </div>
      </header>

      <main id="main">
        {/* HERO */}
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-bg" aria-hidden="true"><span /><span /><span /></div>
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="hero-brand">Olutech DigitalHub</p>
              <h1 id="hero-title">
                <Typewriter
                  prefix="One hub for your"
                  phrases={typedPhrases}
                  summary="One hub for your everyday digital tasks, research assistant services, and engineering and IoT builds."
                />
              </h1>
              <p className="lede">
                Three services under one roof, each with a written scope, a price in naira and a reference code you can quote at any time.
              </p>
              <div className="actions">
                <a className="button button-white" href="#find-your-service">Choose a service</a>
                <a className="text-link" href="#how-it-works">See how a request works</a>
              </div>
              <ul className="chips" aria-label="What every request includes">
                <li>Written scope first</li>
                <li>Price in naira</li>
                <li>Reference code</li>
              </ul>
            </div>

            <div className="stage" role="group" aria-label="The three Olutech services around the hub">
              <span className="track" aria-hidden="true" />
              <span className="track track-outer" aria-hidden="true" />
              <div className="hub">
                <span className="pulse" aria-hidden="true" />
                <span className="pulse pulse-late" aria-hidden="true" />
                <Image src="/olutech-symbol.webp" alt="Olutech" width={627} height={729} priority />
              </div>
              <ul className="orbit">
                {services.map((service, i) => (
                  <li className="sat" key={service.key} style={{ ["--a" as string]: `${-90 + i * 120}deg` }}>
                    <a className="sat-card" href="#services" data-kind={service.key}>
                      <span className="sat-icon"><Icon name={service.key} /></span>
                      <span className="sat-text">
                        <span className="sat-pre">Olutech</span>
                        <span className="sat-name">{service.short.replace("Digital ", "Digital ")}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="section" id="services" aria-labelledby="services-title">
          <div className="wrap">
            <div className="section-head" data-reveal>
              <p className="eyebrow">Our services</p>
              <h2 id="services-title">Three services, one place to start</h2>
              <p>For students, graduates, researchers, job seekers, professionals and small businesses. Each service has its own platform and a clear scope.</p>
            </div>
            <ul className="flip-grid">
              {services.map((service, i) => (
                <li key={service.name} className="flip" data-reveal style={delay(i)} data-kind={service.key}>
                  <FlipCard
                    id={`service-${service.key}`}
                    name={service.name}
                    front={
                      <>
                        <span className="face-icon"><Icon name={service.key} /></span>
                        <h3>{service.name}</h3>
                        <p className="descriptor">{service.descriptor}</p>
                        {service.comingSoon && <p className="soon-badge">Opening soon</p>}
                        <p className="face-lead">{service.lead}</p>
                        <ul className="tag-list tag-list-front">
                          {service.tags.map((tag) => <li key={tag}>{tag}</li>)}
                        </ul>
                        <p className="flip-hint" aria-hidden="true">Hover for details</p>
                      </>
                    }
                    back={
                      <>
                        <p>{service.description}</p>
                        <p className="best-for">Best for: {service.bestFor}</p>
                        {service.comingSoon ? (
                          <p className="soon-button">Opening soon</p>
                        ) : (
                        <a className="button button-white" href={service.href} target="_blank" rel="noopener noreferrer">
                          {service.action}
                          <span className="visually-hidden"> (opens in a new tab)</span>
                        </a>
                        )}
                      </>
                    }
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FINDER */}
        <section className="section section-chalk" id="find-your-service" aria-labelledby="finder-title">
          <div className="wrap">
            <div className="section-head" data-reveal>
              <p className="eyebrow">Find your service</p>
              <h2 id="finder-title">Not sure which one? Pick the job.</h2>
              <p>Choose what sounds closest and we will name the service and take you straight to it.</p>
            </div>
            <div data-reveal style={delay(1)}>
              <ServiceFinder />
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="section" id="how-it-works" aria-labelledby="process-title">
          <div className="wrap">
            <div className="section-head" data-reveal>
              <p className="eyebrow">How it works</p>
              <h2 id="process-title">Four steps, every time</h2>
              <p>Each service has its own workflow, but the path is the same. You are never left guessing.</p>
            </div>
            <ol className="steps">
              {steps.map((step, i) => (
                <li key={step.title} data-reveal style={delay(i)}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* STANDARDS + SLIP */}
        <section className="section section-forest" id="why-olutech" aria-labelledby="standard-title">
          <div className="wrap split">
            <div className="split-head" data-reveal>
              <p className="eyebrow">What stays the same</p>
              <h2 id="standard-title">Whichever service you choose, these five things hold.</h2>
              <figure className="slip-wrap">
                <div className="slip" role="group" aria-label="Example of a request slip">
                  <div className="slip-head">
                    <span>Example request</span>
                    <span className="slip-code" title="Example only">OL-7K4Q2</span>
                  </div>
                  <dl className="slip-fields">
                    <div className="slip-row" style={{ ["--i" as string]: 0 }}><dt>Service</dt><dd>Olutech Digital Research Desk</dd></div>
                    <div className="slip-row" style={{ ["--i" as string]: 1 }}><dt>Scope</dt><dd>Referencing support for one project chapter</dd></div>
                    <div className="slip-row" style={{ ["--i" as string]: 2 }}><dt>Price</dt><dd>Written quote in naira, shown before you pay</dd></div>
                    <div className="slip-row" style={{ ["--i" as string]: 3 }}><dt>Delivery</dt><dd>Stated in the scope, counted from payment confirmation</dd></div>
                  </dl>
                  <ol className="slip-status" aria-label="What happens next">
                    <li className="is-done">Request received</li>
                    <li className="is-done"><span className="stamped">Payment confirmed</span></li>
                    <li>In progress</li>
                    <li>Delivered. Download your copy.</li>
                  </ol>
                </div>
                <figcaption>Example only. Your own request gets its own code, scope and price.</figcaption>
              </figure>
            </div>
            <dl className="facts facts-dark">
              {standards.map((item, i) => (
                <div key={item.term} data-reveal style={delay(i)}>
                  <dt>{item.term}</dt>
                  <dd>{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* STRAIGHT TALK */}
        <section className="section" aria-labelledby="plain-title">
          <div className="wrap">
            <div className="section-head" data-reveal>
              <p className="eyebrow">Straight talk</p>
              <h2 id="plain-title">What we are, and what we are not</h2>
              <p>
                The full detail is in our <a href="/terms">Terms of Use</a> and <a href="/privacy">Privacy Notice</a>.
              </p>
            </div>
            <ul className="talk-grid">
              {straightTalk.map((item, i) => (
                <li key={item.term} data-reveal style={delay(i)}>
                  <span className="talk-icon"><TalkGlyph name={item.icon} /></span>
                  <h3>{item.term}</h3>
                  <p>{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ + CONTACT */}
        <section className="section section-chalk" id="faq" aria-labelledby="faq-title">
          <div className="wrap split">
            <div className="split-head" id="contact" data-reveal>
              <p className="eyebrow">Questions</p>
              <h2 id="faq-title">Answers to what people ask first</h2>
              <p>Still unsure? Tell us what you are trying to do and we will point you to the right service.</p>
              <div className="contact-buttons">
                <a className="button button-whatsapp" href={whatsappHref} target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
                <a className="button button-outline" href="mailto:hello@olutechworld.com?subject=General%20enquiry">Email us</a>
              </div>
              <p className="small">
                WhatsApp {WHATSAPP_DISPLAY}. For an existing request, write to <a href="mailto:support@olutechworld.com">support@olutechworld.com</a> with your reference code. Please never send passwords, banking details or identity numbers.
              </p>
            </div>
            <div className="faq-list" data-reveal style={delay(1)}>
              {faqs.map((faq) => (
                <details key={faq.q}>
                  <summary>{faq.q}</summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CLOSING */}
        <section className="closing" aria-labelledby="closing-title">
          <div className="wrap closing-row">
            <h2 id="closing-title">Ready when you are.</h2>
            <a className="button button-white" href="#find-your-service">Choose a service</a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-grid">
            <div className="footer-brand">
              <Image src="/olutech-symbol.webp" alt="" width={627} height={729} />
              <p className="footer-name">Olutech DigitalHub</p>
            </div>
            <nav aria-label="Services">
              <h2 className="footer-title">Services</h2>
              <ul>
                <li>Olutech e-Services Desk (opening soon)</li>
                <li>Olutech Digital Research Desk (opening soon)</li>
                <li><a href="https://lab.olutechworld.com">Olutech Digital Lab</a></li>
              </ul>
            </nav>
            <nav aria-label="Information">
              <h2 className="footer-title">Information</h2>
              <ul>
                <li><a href="/privacy">Privacy Notice</a></li>
                <li><a href="/terms">Terms of Use</a></li>
                <li><a href="#faq">Questions</a></li>
              </ul>
            </nav>
            <div>
              <h2 className="footer-title">Contact</h2>
              <ul>
                <li><a href={whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp {WHATSAPP_DISPLAY}</a></li>
                <li><a href="mailto:hello@olutechworld.com">hello@olutechworld.com</a></li>
                <li><a href="mailto:support@olutechworld.com">support@olutechworld.com</a></li>
                <li>14B, Oke-fomon Area, Ilorin, Kwara State</li>
              </ul>
            </div>
          </div>
          <div className="footer-base">
            <p className="legal-line">An independent private service provider. Not affiliated with JAMB, WAEC, NECO, any school or any government body. See our <a href="/terms">Terms of Use</a>.</p>
            <p className="legal-line">&copy; 2026 OLUTECH DIGITALHUB ENTERPRISES (BN 10065354)</p>
          </div>
        </div>
      </footer>
    </>
  );
}
