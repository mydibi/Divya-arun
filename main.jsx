import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  const [opened, setOpened] = useState(false);
  const [music, setMusic] = useState(false);
  const weddingMap = 'https://www.google.com/maps/search/?api=1&query=Guruvayur+Temple+Kerala';
  const functionMap = 'https://www.google.com/maps/search/?api=1&query=Vishnu+Inn+East+Nada+Guruvayur';
  const receptionMap = 'https://www.google.com/maps/search/?api=1&query=Sabaris+Convention+Centre+Haripad';

  return <main>
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    {!opened ? <section className="cover-screen">
      <div className="cover-stars">✦ <span>✧</span> ✦</div>
      <p className="eyebrow">A WEDDING INVITATION</p>
      <div className="envelope-wrap" onClick={() => setOpened(true)} role="button" tabIndex="0" onKeyDown={e => e.key === 'Enter' && setOpened(true)} aria-label="Open wedding invitation">
        <div className="envelope">
          <div className="flap"/><div className="envelope-paper"><span className="script">Arun <i>&</i> Divya</span><small>15 · 01 · 2027</small></div>
          <div className="seal">A<span>♥</span>D</div>
        </div>
      </div>
      <h1 className="cover-names">Arun <em>&</em> Divya</h1>
      <p className="cover-date">15 JANUARY 2027 <b>·</b> GURUVAYOOR</p>
      <button className="open-button" onClick={() => setOpened(true)}>OPEN INVITATION <span>↗</span></button>
      <p className="tap-hint">Tap the envelope to open</p>
    </section> : <>
      <header className="topbar"><span>✦ ARUN & DIVYA ✦</span><button onClick={() => setMusic(!music)} aria-label="Toggle music"><span aria-hidden="true">♫</span><small>{music ? 'MUSIC ON' : 'MUSIC OFF'}</small></button></header>
      <section className="hero page-section">
        <div className="ornament">❧ ❦ ❧</div><p className="eyebrow">TOGETHER WITH OUR FAMILIES</p>
        <h1 className="hero-names"><span>Arun A</span><i>&</i><span>Divya S</span></h1>
        <div className="gold-line"><span>✧</span></div>
        <p className="invite-copy">With the blessings of our families,</p><p className="invite-copy">we joyfully invite you to celebrate our wedding.</p>
        <div className="date-panel"><span>FRIDAY</span><strong>15</strong><span>JANUARY 2027</span></div>
        <p className="place-line"><span aria-hidden="true">⌖</span> GURUVAYOOR TEMPLE</p>
        <a className="scroll-cue" href="#celebration">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a>
      </section>
      <section id="celebration" className="event-section page-section">
        <div className="section-kicker">THE CELEBRATION</div><h2>Join us for our<br/><em>special moments</em></h2>
        <article className="event-card temple-card">
          <div className="event-icon">❀</div><p className="event-label">THE WEDDING</p><h3>Wedding Ceremony</h3>
          <p className="event-date">15 January 2027 · Friday</p>
          <div className="event-detail"><span className="mini-icon" aria-hidden="true">⌖</span><span>Guruvayoor Temple<br/><small>Guruvayoor, Kerala</small></span></div>
          <a className="map-link" href={weddingMap} target="_blank" rel="noreferrer">VIEW TEMPLE LOCATION ↗</a>
        </article>
        <article className="event-card function-card">
          <div className="event-icon">✧</div><p className="event-label">WEDDING FUNCTION</p><h3>A gathering of joy</h3>
          <p className="event-date">15 January 2027 · Friday</p>
          <div className="event-detail"><span className="mini-icon" aria-hidden="true">⌖</span><span>Vishnu Inn, East Nada<br/><small>Guruvayoor</small></span></div>
          <div className="event-detail"><span className="mini-icon" aria-hidden="true">◷</span><span>12:10 PM – 12:30 PM</span></div>
          <a className="map-link" href={functionMap} target="_blank" rel="noreferrer">VIEW FUNCTION LOCATION ↗</a>
        </article>
      </section>
      <section className="schedule page-section">
        <p className="section-kicker">SAVE THE DATE</p><h2>Two days of<br/><em>happiness</em></h2>
        <div className="timeline"><div className="timeline-item"><div className="timeline-date">15 <small>JAN</small></div><div><b>Wedding Day</b><p>Guruvayoor Temple</p><small>Wedding function · 12:10 PM – 12:30 PM</small></div></div><div className="timeline-item"><div className="timeline-date">17 <small>JAN</small></div><div><b>Wedding Reception</b><p>Sabaris Convention Centre</p><small>Haripad · 5:00 PM onwards</small></div></div></div>
      </section>
      <section className="reception page-section">
        <div className="reception-frame"><p className="eyebrow">YOU ARE CORDIALLY INVITED TO OUR</p><div className="reception-flower">✿</div><h2>Reception</h2><p className="reception-date">SUNDAY · 17 JANUARY 2027</p><div className="gold-line"><span>✧</span></div><h3>Sabaris Convention Centre</h3><p>Haripad, Kerala</p><div className="time-pill"><span aria-hidden="true">◷</span> 5:00 PM ONWARDS</div><a className="map-link light" href={receptionMap} target="_blank" rel="noreferrer">GET DIRECTIONS ↗</a></div>
      </section>
      <footer className="footer page-section"><div className="footer-heart">♥</div><p>YOUR PRESENCE WILL MAKE OUR DAY<br/>EVEN MORE MEMORABLE</p><h2>Arun <em>&</em> Divya</h2><small>15 · 01 · 2027 &nbsp; | &nbsp; 17 · 01 · 2027</small><button className="back-top" onClick={() => window.scrollTo({top:0,behavior:'smooth'})}>BACK TO TOP ↑</button></footer>
    </>}
  </main>
}

createRoot(document.getElementById('root')).render(<App/>);
