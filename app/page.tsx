"use client";
import { useEffect, useState } from "react";

const cast = [
  {name:"Tanjiro Kamado",kanji:"竈門 炭治郎",role:"THE KIND-HEARTED SWORDSMAN",desc:"A gentle soul carrying an unbreakable resolve. His compassion is as sharp as his blade.",color:"#e52820",image:"/images/tanjiro-hero.webp"},
  {name:"Nezuko Kamado",kanji:"竈門 禰豆子",role:"THE AWAKENED DEMON",desc:"A fierce protector whose humanity remains bright, even in the darkest moments.",color:"#d96a9a",image:"/images/tanjiro-hero.webp"},
  {name:"Zenitsu Agatsuma",kanji:"我妻 善逸",role:"THUNDER BREATHING",desc:"Fear and courage exist side by side. When it matters most, thunder answers.",color:"#d8a52b",image:"/images/tanjiro-hero.webp"},
  {name:"Inosuke Hashibira",kanji:"嘴平 伊之助",role:"BEAST BREATHING",desc:"Instinct, speed and wild determination. A fighter who refuses to be contained.",color:"#6b9e9b",image:"/images/tanjiro-hero.webp"}
];
const hashira = [
  {n:"01 / 水",symbol:"水",style:"WATER BREATHING",name:"Giyu Tomioka",kind:"water"},
  {n:"02 / 炎",symbol:"炎",style:"FLAME BREATHING",name:"Kyojuro Rengoku",kind:"flame"},
  {n:"03 / 霞",symbol:"霞",style:"MIST BREATHING",name:"Muichiro Tokito",kind:"mist"}
];
export default function Home(){
  const [active,setActive]=useState(0),[menu,setMenu]=useState(false),[cursor,setCursor]=useState({x:0,y:0,show:false}),[reduce,setReduce]=useState(false);
  const person=cast[active];
  useEffect(()=>{const m=matchMedia("(prefers-reduced-motion: reduce)");const f=()=>setReduce(m.matches);f();m.addEventListener?.("change",f);return()=>m.removeEventListener?.("change",f)},[]);
  useEffect(()=>{const move=(e:MouseEvent)=>setCursor({x:e.clientX,y:e.clientY,show:true});const leave=()=>setCursor(p=>({...p,show:false}));window.addEventListener("mousemove",move,{passive:true});document.addEventListener("mouseleave",leave);return()=>{window.removeEventListener("mousemove",move);document.removeEventListener("mouseleave",leave)}},[]);
  return <main className={reduce?"site reduced":"site"}>
    <div className="grain"/><header className="topbar">
      <a className="brand" href="#"><b>鬼</b><span>KIMETSU <i>/ ARCHIVE</i></span></a>
      <button className="menu" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation"><span/><span/></button>
      <nav className={menu?"nav open":"nav"}><a href="#characters" onClick={()=>setMenu(false)}>CHARACTERS</a><a href="#story" onClick={()=>setMenu(false)}>THE STORY</a><a href="#hashira" onClick={()=>setMenu(false)}>HASHIRA</a></nav>
      <small>FAN-MADE EXPERIENCE · 001</small>
    </header>
    <section className="hero" id="characters">
      <div className="index"><b>01</b><i/> THE DEMON SLAYER CHRONICLES</div>
      <div className="copy">
        <p className="eyebrow">THE WORLD OF KIMETSU NO YAIBA</p>
        <h1 key={person.name}><span>{active===0?"BEYOND":person.name.split(" ")[0].toUpperCase()}</span><em>{active===0?"THE BLADE.":"THE ORDINARY."}</em></h1>
        <div className="bio" key={person.name+"bio"}><span className="kanji">{person.kanji}</span><h2>{person.name}</h2><p>{person.desc}</p><a href="#story">DISCOVER THE STORY <b>↗</b></a></div>
      </div>
      <div className="art">
        <div className="red-stroke stroke1"/><div className="red-stroke stroke2"/><div className="red-stroke stroke3"/>
        <div className="art-image"><img src={person.image} alt={person.name+" artwork"}/></div>
        <div className="vertical">鬼滅の刃 <small>DEMON SLAYER</small></div><div className="art-label">FIG. 0{active+1} — {person.role}</div>
      </div>
      <div className="selector"><label>SELECT A CHARACTER</label>{cast.map((c,i)=><button key={c.name} onClick={()=>setActive(i)} className={i===active?"chosen":""} style={{"--accent":c.color} as React.CSSProperties}><small>0{i+1}</small>{c.name}<b>↗</b></button>)}</div>
      <div className="scroll">↓ &nbsp; SCROLL TO EXPLORE</div>
    </section>
    <section className="story" id="story"><div className="kicker">02 / THE PURPOSE <i/></div><div className="story-grid"><h2>EVERY BLADE<br/><em>HAS A STORY.</em></h2><div><p>In a world where darkness moves after sunset, a new generation of swordsmen rises. This archive is a tribute to the characters, the craft, and the moments that make their journey unforgettable.</p><small>A FAN-MADE VISUAL ARCHIVE — NOT AN OFFICIAL WEBSITE</small></div></div><footer><span>THE JOURNEY CONTINUES</span><span>鬼滅の刃</span></footer></section>
    <section className="hashira" id="hashira"><div className="kicker">03 / THE CORPS <i/></div><div className="hashira-head"><div><p className="eyebrow">THE ONES WHO STAND AGAINST THE NIGHT</p><h2>THE <em>HASHIRA.</em></h2></div><p>Strength takes many forms.<br/>Every path has its own discipline.</p></div><div className="cards">{hashira.map(h=><article className={"pillar "+h.kind} key={h.name}><small>{h.n}</small><strong>{h.symbol}</strong><div><label>{h.style}</label><h3>{h.name}</h3></div><b>↗</b></article>)}</div></section>
    <footer className="site-footer"><a className="brand" href="#"><b>鬼</b><span>KIMETSU <i>/ ARCHIVE</i></span></a><small>MADE FOR THE LOVE OF THE STORY</small><a href="#characters">BACK TO TOP ↑</a></footer>
    <div className="cursor" style={{transform:`translate3d(${cursor.x}px,${cursor.y}px,0)`,opacity:cursor.show&&!reduce?1:0}}><img src="/images/tanjiro-hero.webp" alt=""/><span>鬼</span></div>
  </main>
}
