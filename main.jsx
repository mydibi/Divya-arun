
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const weddingMap =
  'https://www.google.com/maps/search/?api=1&query=Guruvayur+Sree+Krishna+Temple+Kerala';
const functionMap =
  'https://www.google.com/maps/search/?api=1&query=Vishnu+Inn+East+Nada+Guruvayur';
const receptionMap =
  'https://www.google.com/maps/search/?api=1&query=Sabaris+Convention+Centre+Haripad';

const CalendarIcon = () => (
  <svg className="detail-icon" viewBox="0 0 24 24">
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M16 3v4M8 3v4M3 10h18" />
  </svg>
);

const ClockIcon = () => (
  <svg className="detail-icon" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

const LocationIcon = () => (
  <svg className="detail-icon" viewBox="0 0 24 24">
    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

function App() {
  const [opened, setOpened] = useState(false);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

useEffect(() => {
  if (!opened) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show-content');
      } else {
        entry.target.classList.remove('show-content');
      }
    });
  }, {
    threshold: 0.15
  });

  document.querySelectorAll('.animate-on-scroll').forEach((element) => {
    observer.observe(element);
  });

  return () => observer.disconnect();
}, [opened]);

  const target = new Date('2027-01-15T00:00:00+05:30');
  const diff = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  return (
    <main className="site-shell">
      {!opened ? (
        /* ORIGINAL OPENING ENVELOPE - UNCHANGED */
        <section className="envelope-screen">
          <div className="night-glow" />
          <p className="top-caption">A SPECIAL INVITATION</p>

          <button
            className="envelope-button"
            onClick={() => setOpened(true)}
            aria-label="Open the wedding invitation"
          >
            <span className="envelope-back" />
            <span className="envelope-left" />
            <span className="envelope-right" />
            <span className="envelope-bottom" />
            <span className="envelope-flap" />
            <span className="wax-seal">
              <span>A <i>♥</i> D</span>
            </span>
            <span className="tiny-flower flower-one">✿</span>
            <span className="tiny-flower flower-two">✿</span>
          </button>

          <p className="open-hint">TAP THE SEAL TO OPEN</p>
          <p className="envelope-date">
            15 JANUARY 2027&nbsp; · &nbsp;GURUVAYUR
          </p>
        </section>
      ) : (
        <>
          
<div className="falling-petals" aria-hidden="true">
  {Array.from({ length: 19 }, (_, i) => (
    <div
      className="petal"
      key={i}
      style={{
        "--x": `${(i * 71) % 100}%`,
        "--size": `${10 + (i % 4) * 2}px`,
        "--drift": `${(i % 2 === 0 ? 1 : -1) * (35 + (i % 3) * 15)}px`,
        "--spin": `${i % 2 === 0 ? 360 : -360}deg`,
        "--fall-duration": `${12 + (i % 5) * 2}s`,
        "--sway-duration": `${4 + (i % 3)}s`,
        "--delay": `${-(i % 12)}s`,
        "--opacity": `${0.65 + (i % 3) * 0.1}`
      }}
    >
      <div className="petal-inner">
        <svg viewBox="0 0 40 40">
          <path
            d="M20 3 C29 3, 36 11, 35 21 C34 30, 26 36, 20 38 C14 36, 6 30, 5 21 C4 11, 11 3, 20 3 Z"
           fill={["#ed9bb5", "#e88eaa", "#f2b0c3", "#df829f"][i % 4]}
          />
        </svg>
      </div>
    </div>
  ))}
</div>



          <header className="site-header">
            <a className="header-brand" href="#invitation">
              ✦ ARUN &amp; DIVYA ✦
            </a>
            <a className="header-link" href="#celebration">
              EXPLORE ↓
            </a>
          </header>

          
{/* INSIDE COVER */}
<section className="name-cover page" id="invitation">
  <div className="cover-ornament reveal delay-1">
    ❧　✧　❧
  </div>

  <p className="small-gold reveal delay-2">
    TOGETHER WITH OUR FAMILIES
  </p>

  <h1 className="reveal delay-3">
    <span>Arun A</span>
    <b>&amp;</b>
    <span>Divya S</span>
  </h1>

  <div className="gold-rule reveal delay-4">
    <span>✧</span>
  </div>

  <p className="cover-message reveal delay-5">
    With the blessings of our families,
    <br />
    we joyfully invite you to celebrate our wedding.
  </p>

  <div className="cover-date reveal delay-6">
    <span>FRIDAY</span>
    <strong>15</strong>
    <span>JANUARY 2027</span>
  </div>

  <a className="scroll-cue reveal delay-7" href="#celebration">
    SCROLL TO EXPLORE ↓
  </a>
</section>


          {/* CELEBRATION CARDS */}
          <section className="celebration-section animate-on-scroll" id="celebration">
            <div className="section-heading">
              <p className="eyebrow">THE CELEBRATION</p>
              <h2>
                Join us for our
                <br />
                <em>special moments</em>
              </h2>
            </div>

            <div className="celebration-grid">
              <article className="event-card">
                <div className="event-icon">❀</div>
                <p className="eyebrow">THE WEDDING</p>
                <h3>Wedding Ceremony</h3>
                <p className="event-date"><CalendarIcon /> 15 January 2027 · Friday</p>

                <div className="event-location">
                  <span><LocationIcon /></span>
                  <div>
                    <strong>Guruvayur Sree Krishna Temple</strong>
                    <small>Guruvayur, Kerala</small>
                  </div>
                </div>

                <a href={weddingMap} target="_blank" rel="noreferrer">
                  VIEW TEMPLE LOCATION ↗
                </a>
              </article>

              <article className="event-card">
                <div className="event-icon">✧</div>
                <p className="eyebrow">WEDDING FUNCTION</p>
                <h3>A gathering of joy</h3>
                <p className="event-date"><CalendarIcon /> 15 January 2027 · Friday</p>

                <div className="event-location">
                  <span><LocationIcon /></span>
                  <div>
                    <strong>Vishnu Inn, East Nada</strong>
                    <small>Guruvayur</small>
                  </div>
                </div>

                <p className="event-time"><ClockIcon /> 12:10 PM – 12:30 PM</p>

                <a href={functionMap} target="_blank" rel="noreferrer">
                  VIEW FUNCTION LOCATION ↗
                </a>
              </article>
            </div>
          </section>

          {/* TWO-DAY TIMELINE */}
          <section className="timeline-section page animate-on-scroll" id="timeline">
            <p className="eyebrow">SAVE THE DATE</p>
            <h2>
              Two days of
              <br />
              <em>happiness</em>
            </h2>

            
<div className="glass-timeline">

  {/* WEDDING DAY */}
  <article className="glass-timeline-item">
    <div className="glass-timeline-dot"></div>

    <div className="glass-event-card">
      <h3>Wedding Day</h3>
      <h4>15 January 2027</h4>

      <p>
        <LocationIcon />
        <span>Guruvayur Sree Krishna Temple</span>
      </p>

      <small>
        <ClockIcon />
        <span>Wedding function · 12:10 PM – 12:30 PM</span>
      </small>
    </div>
  </article>

  {/* WEDDING RECEPTION */}
  <article className="glass-timeline-item">
    <div className="glass-timeline-dot"></div>

    <div className="glass-event-card">
      <h3>Wedding Reception</h3>
      <h4>17 January 2027</h4>

      <p>
        <LocationIcon />
        <span>Sabaris Convention Centre, Haripad</span>
      </p>

      <small>
        <ClockIcon />
        <span>5:30 PM onwards</span>
      </small>
    </div>
  </article>

</div>

                <div className="timeline-content">
                  <h3>Wedding Day</h3>
                  <p><LocationIcon /> &nbsp; Guruvayur Sree Krishna Temple</p>
                  <small><ClockIcon /> &nbsp; Wedding function · 12:10 PM – 12:30 PM</small>
                </div>
              </article>

              <article className="timeline-item">
                <div className="timeline-date">
                  <strong>17</strong>
                  <span>JAN</span>
                </div>
                <div className="timeline-content">
                  <h3>Wedding Reception</h3>
                  <p><LocationIcon /> &nbsp; Sabaris Convention Centre, Haripad</p>
                   <small><ClockIcon /> &nbsp; 5:30 PM onwards</small>
                </div>
              </article>
            </div>
          </section>

          
{/* RECEPTION INVITATION */}
<section className="reception-section page animate-on-scroll" id="reception">
  <div className="reception-card">

    <p className="eyebrow">YOU ARE CORDIALLY INVITED TO OUR</p>

    <div className="reception-flower">✿</div>

    <h2 className="reception-title">Wedding Reception</h2>

    <p className="reception-date">
      <CalendarIcon /> &nbsp; SUNDAY · 17 JANUARY 2027
    </p>

    <div className="reception-divider">✧</div>

    <h3 className="reception-venue">
      Sabaris Convention Centre
    </h3>

    <p className="reception-place">
      <LocationIcon /> &nbsp; Haripad, Kerala
    </p>

    <div className="reception-time">
      <ClockIcon /> &nbsp; 5:30 PM ONWARDS
    </div>

    <a href={receptionMap} target="_blank" rel="noreferrer">
      GET DIRECTIONS ↗
    </a>

  </div>
</section>


          {/* COUNTDOWN */}
         <section className="countdown-section page animate-on-scroll">
            <p className="eyebrow">COUNTING THE MOMENTS</p>
            <h2>
              Until we say
              <br />
              <em>“I do”</em>
            </h2>

            <div className="count-grid">
              <div><strong>{days}</strong><span>DAYS</span></div>
              <div><strong>{hours}</strong><span>HOURS</span></div>
              <div><strong>{minutes}</strong><span>MINUTES</span></div>
              <div><strong>{seconds}</strong><span>SECONDS</span></div>
            </div>
          </section>

          {/* CLOSING */}
          <footer className="closing-section animate-on-scroll">
            <div className="closing-flower">♥</div>
            <p className="eyebrow">
              YOUR PRESENCE WILL MAKE OUR DAY
              <br />
              EVEN MORE MEMORABLE
            </p>
            <div className="closing-names">
              Arun <i>&amp;</i> Divya
            </div>
            <p className="closing-date">
              15 · 01 · 2027 &nbsp; | &nbsp; 17 · 01 · 2027
            </p>
            <a href="#invitation" className="back-top">
              BACK TO TOP ↑
            </a>
          </footer>
        </>
      )}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
