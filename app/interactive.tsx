"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/* ---------- Site navigation ----------
   One <nav>, one list. Below the breakpoint the list is a native popover opened by
   the Menu button; at the breakpoint CSS shows the same list inline. */

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#find-your-service", label: "Find my service" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#faq", label: "Questions" },
  { href: "#contact", label: "Contact" }
];

export function SiteNav() {
  const menu = useRef<HTMLUListElement>(null);

  const closeMenu = () => {
    const el = menu.current;
    if (el && el.matches(":popover-open")) el.hidePopover();
  };

  return (
    <nav className="site-nav" aria-label="Main">
      <button className="menu-button" type="button" popoverTarget="site-menu">
        Menu
      </button>
      <ul id="site-menu" className="site-menu" popover="auto" ref={menu}>
        {navLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ---------- Service finder ---------- */

type ServiceKey = "cafe" | "research" | "lab";

const jobs: { label: string; service: ServiceKey }[] = [
  { label: "Check results or register for something", service: "cafe" },
  { label: "Prepare a print-ready document", service: "cafe" },
  { label: "Build or refresh my CV", service: "cafe" },
  { label: "Referencing or a similarity report", service: "research" },
  { label: "Prepare a manuscript", service: "research" },
  { label: "Feedback on my project", service: "research" },
  { label: "Build an IoT or embedded system", service: "lab" },
  { label: "Fix or debug my electronics", service: "lab" },
  { label: "Document my technical project", service: "lab" }
];

const results: Record<ServiceKey, { name: string; line: string; href: string; action: string; comingSoon?: boolean }> = {
  cafe: {
    name: "Olutech e-Services Desk",
    line: "Registrations, results and documents, handled online by our staff. You see what is needed and what it costs before you pay.",
    href: "https://cafe.olutechworld.com",
    action: "Open the e-Services Desk",
    comingSoon: true
  },
  research: {
    name: "Olutech Digital Research Desk",
    line: "Research assistance that makes your work stronger and keeps it yours. Scope and price come first.",
    href: "https://research.olutechworld.com",
    action: "Open the Research Desk",
    comingSoon: true
  },
  lab: {
    name: "Olutech Digital Lab",
    line: "Engineering support from first idea to a working, documented system.",
    href: "https://lab.olutechworld.com",
    action: "Open the Digital Lab"
  }
};

export function ServiceFinder() {
  const [selected, setSelected] = useState<number | null>(null);
  const result = selected === null ? null : results[jobs[selected].service];

  return (
    <div className="finder">
      <fieldset className="finder-options">
        <legend>What do you need help with?</legend>
        <div className="option-list">
          {jobs.map((job, index) => (
            <label className="option" key={job.label}>
              <input
                type="radio"
                name="job"
                value={job.label}
                checked={selected === index}
                onChange={() => setSelected(index)}
              />
              <span>{job.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="finder-result" aria-live="polite">
        {result ? (
          <>
            <h3>{result.name}</h3>
            <p>{result.line}</p>
            {result.comingSoon ? (
              <p className="soon-button">Opening soon</p>
            ) : (
              <a className="button" href={result.href} target="_blank" rel="noopener noreferrer">
                {result.action}
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            )}
          </>
        ) : (
          <p className="finder-empty">Choose the job that sounds closest and we will name the right service.</p>
        )}
      </div>
    </div>
  );
}

/* ---------- Typewriter ----------
   Types a phrase, holds it, deletes it, then types the next one. The first phrase is
   rendered in full on the server, so the page reads correctly without JavaScript and
   for visitors who ask for reduced motion (the loop never starts for them).
   The animated span is hidden from assistive technology; a visually hidden sentence
   carries the full meaning once. */

export function Typewriter({ prefix, phrases, summary }: { prefix: string; phrases: string[]; summary: string }) {
  const [text, setText] = useState(phrases[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let index = 0;
    let length = phrases[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const phrase = phrases[index];
      if (deleting) {
        length -= 1;
        setText(phrase.slice(0, Math.max(length, 0)));
        if (length <= 0) {
          deleting = false;
          index = (index + 1) % phrases.length;
          timer = setTimeout(tick, 320);
          return;
        }
        timer = setTimeout(tick, 32);
      } else {
        length += 1;
        setText(phrases[index].slice(0, length));
        if (length >= phrases[index].length) {
          deleting = true;
          timer = setTimeout(tick, 1900);
          return;
        }
        timer = setTimeout(tick, 62);
      }
    };

    timer = setTimeout(tick, 2200);
    return () => clearTimeout(timer);
    // phrases is a module constant, so the loop starts once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <span className="visually-hidden">{summary}</span>
      <span aria-hidden="true">
        {prefix}
        <span className="typed">
          {" "}
          <span className="typed-text">{text}</span>
          <span className="caret" />
        </span>
      </span>
    </>
  );
}

/* ---------- Flip card ----------
   With a mouse, CSS flips the card on hover and on keyboard focus. On touch screens
   (no hover) each face carries a real button that toggles the flip. The face that is
   turned away is made inert there, so keyboard and screen reader users never reach
   hidden links. Focus moves to the button of the face that has just been shown. */

export function FlipCard({ id, name, front, back }: { id: string; name: string; front: ReactNode; back: ReactNode }) {
  const [flipped, setFlipped] = useState(false);
  const [touch, setTouch] = useState(false);
  const frontButton = useRef<HTMLButtonElement>(null);
  const backButton = useRef<HTMLButtonElement>(null);
  const userToggled = useRef(false);

  useEffect(() => {
    const query = window.matchMedia("(hover: none), (pointer: coarse)");
    const update = () => setTouch(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!userToggled.current) return;
    (flipped ? backButton : frontButton).current?.focus({ preventScroll: true });
  }, [flipped]);

  const toggle = () => {
    userToggled.current = true;
    setFlipped((value) => !value);
  };

  return (
    <div className={`flip-inner${flipped ? " is-flipped" : ""}`}>
      <div className="face face-front" inert={touch && flipped}>
        {front}
        <button type="button" className="flip-toggle" ref={frontButton} aria-expanded={flipped} aria-controls={`${id}-back`} onClick={toggle}>
          Tap for details
          <span className="visually-hidden"> about {name}</span>
        </button>
      </div>
      <div className="face face-back" id={`${id}-back`} inert={touch && !flipped}>
        {back}
        <button type="button" className="flip-toggle flip-toggle-back" ref={backButton} onClick={toggle}>
          Back to summary
          <span className="visually-hidden"> for {name}</span>
        </button>
      </div>
    </div>
  );
}
