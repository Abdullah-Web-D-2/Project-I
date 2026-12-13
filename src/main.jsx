import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, CalendarDays, Check, ChevronDown, Menu, Play, Search, Sparkles, X } from 'lucide-react';
import './styles.css';

const homes = [
  { name: 'Casa Sol', place: 'Palm Springs, CA', type: 'Entire villa', price: '$420', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1100&q=85', tag: 'Desert modern' },
  { name: 'The Juniper', place: 'Joshua Tree, CA', type: 'Entire home', price: '$295', image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1100&q=85', tag: 'Stargazer pick' },
  { name: 'Villa Marea', place: 'Malibu, CA', type: 'Oceanfront stay', price: '$780', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85', tag: 'New this week' }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [saved, setSaved] = useState([]);
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const toggleSave = (name) => setSaved((items) => items.includes(name) ? items.filter((item) => item !== name) : [...items, name]);
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return <div className="site-shell">
    <nav className="nav">
      <button className="brand" onClick={() => scrollTo('top')}><span className="brand-mark">N</span><span>NARMED<span className="brand-dot">.</span></span></button>
      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <button onClick={() => scrollTo('stays')}>Find a stay</button><button onClick={() => scrollTo('story')}>Our approach</button><button onClick={() => scrollTo('journal')}>Journal</button>
      </div>
      <div className="nav-actions"><button className="ghost-button" onClick={() => scrollTo('contact')}>List your property <ArrowUpRight size={16}/></button><button className="menu-button" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button></div>
    </nav>

    <main id="top">
      <section className="hero">
        <div className="hero-copy reveal"><div className="eyebrow"><span className="eyebrow-line"/> Curated spaces for slow living</div><h1>Stay somewhere<br/><em>you’ll remember.</em></h1><p>Thoughtfully designed homes in places that make you want to linger a little longer.</p><div className="hero-buttons"><button className="primary-button" onClick={() => scrollTo('stays')}>Explore stays <ArrowUpRight size={17}/></button><button className="play-button" onClick={() => scrollTo('story')}><span><Play size={14} fill="currentColor"/></span> See our approach</button></div></div>
        <div className="hero-visual"><div className="hero-image"></div><div className="floating-note note-one"><Sparkles size={15}/><span>Handpicked<br/><strong>stays</strong></span></div><div className="floating-note note-two"><span className="mini-stars">★★★★★</span><strong>4.98</strong><small>guest rating</small></div><div className="orbit orbit-a"></div><div className="orbit orbit-b"></div></div>
        <div className="scroll-hint"><span>Scroll to wander</span><div className="scroll-line"></div></div>
      </section>

      <section className="search-panel"><div className="search-field"><Search size={19}/><div><label>Where to?</label><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by city or vibe"/></div></div><div className="search-field"><CalendarDays size={19}/><div><label>When?</label><span>Dates are flexible</span></div><ChevronDown size={16}/></div><button className="search-button" onClick={() => {setSubmitted(true); setTimeout(() => setSubmitted(false), 2200)}}>{submitted ? <><Check size={18}/> Sent!</> : <>Start exploring <ArrowUpRight size={17}/></>}</button></section>

      <section className="section stays" id="stays"><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> The good stuff</div><h2>Places with a<br/><em>point of view.</em></h2></div><button className="text-link">View all stays <ArrowUpRight size={16}/></button></div><div className="home-grid">{homes.map((home) => <article className="home-card" key={home.name}><div className="home-image"><img src={home.image} alt={home.name}/><span className="home-tag">{home.tag}</span><button className={`save-button ${saved.includes(home.name) ? 'saved' : ''}`} onClick={() => toggleSave(home.name)}>{saved.includes(home.name) ? '♥' : '♡'}</button></div><div className="home-info"><div><h3>{home.name}</h3><p>{home.place} · {home.type}</p></div><strong>{home.price}<small> / night</small></strong></div></article>)}</div></section>

      <section className="statement" id="story"><div className="statement-shape shape-left"></div><div className="statement-content"><div className="eyebrow"><span className="eyebrow-line"/> Why Narmed</div><h2>We believe a good stay<br/>changes your <em>whole day.</em></h2><p>Every home is chosen for its character, cared for by people who know the neighborhood, and made ready for the moments in between.</p><button className="outline-button">Our point of view <ArrowUpRight size={16}/></button></div><div className="statement-shape shape-right"></div></section>

      <section className="journal" id="journal"><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> From the journal</div><h2>Notes for <em>wandering.</em></h2></div><button className="text-link">Read the journal <ArrowUpRight size={16}/></button></div><div className="journal-grid"><article className="journal-feature"><div className="journal-photo photo-one"></div><span>FIELD NOTES · 06.12.24</span><h3>A weekend in the high desert: a little guide to doing less.</h3></article><article className="journal-small"><div className="journal-photo photo-two"></div><span>THE LOCAL EDIT · 05.28.24</span><h3>Five places to find the best coffee in California.</h3></article><article className="journal-small"><div className="journal-photo photo-three"></div><span>GOOD TO KNOW · 05.14.24</span><h3>How to make any room feel more like home.</h3></article></div></section>

      <footer id="contact"><div className="footer-top"><div><button className="brand footer-brand" onClick={() => scrollTo('top')}><span className="brand-mark">N</span><span>NARMED<span className="brand-dot">.</span></span></button><p>Spaces worth staying for.</p></div><div className="footer-links"><div><span>Explore</span><button>All stays</button><button>Long stays</button><button>Gift a stay</button></div><div><span>Company</span><button>About Narmed</button><button>Our journal</button><button>List your property</button></div><div><span>Say hello</span><button>Instagram ↗</button><button>Email us ↗</button></div></div></div><div className="footer-bottom"><span>© 2024 Narmed Living Co.</span><span>Made for the in-between.</span><span>Privacy · Terms</span></div></footer>
    </main>
  </div>
}

createRoot(document.getElementById('root')).render(<App />);
