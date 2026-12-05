"use client";
import { CSSProperties, useEffect, useRef, useState } from "react";

const characters = [
  {
    id: "tanjiro",
    name: "Tanjiro Kamado",
    kanji: "竈門 炭治郎",
    epithet: "THE KIND-HEARTED SWORDSMAN",
    description: "A quiet resolve. A heart that refuses to harden. The journey begins with one promise.",
    image: "data:image/webp;base64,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",
    accent: "#e64a2e",
    number: "01",
  },
  {
    id: "nezuko",
    name: "Nezuko Kamado",
    kanji: "竈門 禰豆子",
    epithet: "THE AWAKENED DEMON",
    description: "A fierce protector whose humanity burns brighter than the darkness around her.",
    image: "data:image/webp;base64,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",
    accent: "#d86b91",
    number: "02",
  },
];

export default function Home() {
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [lensVisible, setLensVisible] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: -300, y: -300 });
  const smooth = useRef({ x: -300, y: -300 });
  const character = characters[active];
  const alternate = characters[active === 0 ? 1 : 0];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener?.("change", sync);
    return () => media.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    if (reduceMotion || window.matchMedia("(pointer: coarse)").matches) return;
    let frame = 0;
    const move = (event: PointerEvent) => {
      pointer.current = { x: event.clientX, y: event.clientY };
    };
    const animate = () => {
      smooth.current.x += (pointer.current.x - smooth.current.x) * 0.13;
      smooth.current.y += (pointer.current.y - smooth.current.y) * 0.13;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${smooth.current.x}px, ${smooth.current.y}px, 0) translate(-50%, -50%)`;
      }
      frame = requestAnimationFrame(animate);
    };
    window.addEventListener("pointermove", move, { passive: true });
    frame = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, [reduceMotion]);

  return (
    <main className={reduceMotion ? "site reduced-motion" : "site"}>
      <svg className="filter-defs" aria-hidden="true">
        <filter id="liquid-warp" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="2" seed="8" result="noise">
            <animate attributeName="baseFrequency" values="0.012 0.02;0.018 0.028;0.012 0.02" dur="7s" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="13" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div className="film-grain" />
      <header className="header">
        <a className="wordmark" href="#" aria-label="Kimetsu Archive home">
          <span className="wordmark-mark">鬼</span>
          <span>KIMETSU <i>ARCHIVE</i></span>
        </a>
        <nav className={menuOpen ? "navigation is-open" : "navigation"}>
          <a href="#characters" onClick={() => setMenuOpen(false)}>CHARACTERS</a>
          <a href="#archive" onClick={() => setMenuOpen(false)}>THE ARCHIVE</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>ABOUT</a>
        </nav>
        <div className="header-note">A FAN-MADE VISUAL STUDY <span> / </span> 001</div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          <span /><span />
        </button>
      </header>

      <section className="hero" id="characters" style={{ "--accent": character.accent } as CSSProperties}>
        <div className="hero-meta"><span>THE WORLD OF</span><b>DEMON SLAYER</b><i /></div>
        <div className="hero-copy">
          <p className="eyebrow"><span /> KIMETSU NO YAIBA — CHARACTER FILE {character.number}</p>
          <h1 key={character.id}><span>{active === 0 ? "THE WAY" : "THE HEART"}</span><em>{active === 0 ? "OF THE BLADE." : "THAT ENDURES."}</em></h1>
          <div className="character-info" key={character.id + "-info"}>
            <div className="kanji">{character.kanji}</div>
            <p className="character-role">{character.epithet}</p>
            <h2>{character.name}</h2>
            <p className="description">{character.description}</p>
            <a className="text-link" href="#archive">EXPLORE THE ARCHIVE <span>↗</span></a>
          </div>
        </div>

        <div
          className="hero-art"
          onMouseEnter={() => setLensVisible(true)}
          onMouseLeave={() => setLensVisible(false)}
          aria-label={character.name + " artwork"}
        >
          <div className="art-backdrop" />
          <div className="art-frame">
            <img key={character.image} src={character.image} alt={character.name + " — supplied artwork"} />
          </div>
          <div className="art-index"><span>FIG.</span> {character.number}</div>
          <div className="art-vertical">鬼滅の刃 <small>DEMON SLAYER</small></div>
          <div className="brush brush-one" /><div className="brush brush-two" />
          <div className="art-caption">{character.name.toUpperCase()} <span>—</span> {character.epithet}</div>
          <div className="art-hint"><span>+</span> MOVE TO REVEAL</div>
        </div>

        <div className="character-switcher">
          <span className="switcher-label">SELECT A FILE</span>
          {characters.map((item, index) => (
            <button
              key={item.id}
              className={active === index ? "character-tab active" : "character-tab"}
              onClick={() => setActive(index)}
              aria-pressed={active === index}
              style={{ "--tab-accent": item.accent } as CSSProperties}
            >
              <span className="tab-number">{item.number}</span>
              <span>{item.name}</span>
              <b>↗</b>
            </button>
          ))}
        </div>
        <div className="scroll-cue"><span /> SCROLL TO DISCOVER</div>
      </section>

      <section className="archive-section" id="archive">
        <div className="section-topline"><span>02 / THE ARCHIVE</span><i /></div>
        <div className="archive-heading">
          <h2>NOT JUST<br /><em>CHARACTERS.</em></h2>
          <p>A visual collection built around the people, emotion and atmosphere of Kimetsu no Yaiba. Select a file. Stay for the details.</p>
        </div>
        <div className="archive-grid">
          {characters.map((item, index) => (
            <button className={"archive-card " + (active === index ? "selected" : "")} key={item.id} onClick={() => { setActive(index); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
              <div className="archive-image"><img src={item.image} alt={item.name + " artwork"} /><span className="image-number">{item.number} / 02</span><span className="image-open">OPEN FILE ↗</span></div>
              <div className="archive-card-info"><span>{item.kanji}</span><h3>{item.name}</h3><small>{item.epithet}</small></div>
            </button>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="section-topline"><span>03 / THE INTENTION</span><i /></div>
        <div className="about-layout">
          <h2>BUILT FOR<br /><em>THE FEELING.</em></h2>
          <div className="about-copy">
            <p>This is an independent fan-made visual archive. The direction is simple: let the artwork lead, keep the interface quiet, and make every movement feel deliberate.</p>
            <span>ARTWORK PROVIDED BY THE SITE CREATOR · FAN PROJECT · NOT AFFILIATED WITH THE OFFICIAL SERIES</span>
          </div>
        </div>
        <div className="closing-mark"><span>鬼滅の刃</span><i>THE STORY CONTINUES</i></div>
      </section>

      <footer className="footer">
        <a className="wordmark" href="#"><span className="wordmark-mark">鬼</span><span>KIMETSU <i>ARCHIVE</i></span></a>
        <small>MADE WITH RESPECT FOR THE ART</small>
        <a href="#characters">BACK TO TOP ↑</a>
      </footer>

      <div ref={cursorRef} className={lensVisible && !reduceMotion ? "liquid-lens visible" : "liquid-lens"} aria-hidden="true">
        <img src={alternate.image} alt="" />
        <span>{alternate.kanji}</span>
      </div>
    </main>
  );
}
