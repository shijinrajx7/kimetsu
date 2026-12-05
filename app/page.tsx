"use client";
import { useEffect, useRef, useState } from "react";

const characters = [
  {
    id: "tanjiro",
    name: "Tanjiro Kamado",
    kanji: "竈門 炭治郎",
    epithet: "THE KIND-HEARTED SWORDSMAN",
    description: "A quiet resolve. A heart that refuses to harden. The journey begins with one promise.",
    image: "/images/tanjiro.webp",
    accent: "#e64a2e",
    number: "01",
  },
  {
    id: "nezuko",
    name: "Nezuko Kamado",
    kanji: "竈門 禰豆子",
    epithet: "THE AWAKENED DEMON",
    description: "A fierce protector whose humanity burns brighter than the darkness around her.",
    image: "/images/nezuko.webp",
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

      <section className="hero" id="characters" style={{ "--accent": character.accent } as React.CSSProperties}>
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
              style={{ "--tab-accent": item.accent } as React.CSSProperties}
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
