
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const weddingMap = 'https://www.google.com/maps/search/?api=1&query=Guruvayur+Temple+Kerala';
const functionMap = 'https://www.google.com/maps/search/?api=1&query=Vishnu+Inn+East+Nada+Guruvayur';
const receptionMap = 'https://www.google.com/maps/search/?api=1&query=Sabaris+Convention+Centre+Haripad';

function App() {
  const [opened, setOpened] = useState(false);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const target = new Date('2027-01-15T00:00:00+05:30');
  const diff = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  return (
    <main className="site-shell">
      {!opened ? (
        <section className="envelope-screen">
          <div className="night-glow" />
          <p className="top-caption">A SPECIAL INVITATION</p>

          <button
            className="envelope-button"
            onClick={() => setOpened(true)}
            aria-label="Open the wedding invitation"
          >
            <span className="envelope-back" />
            <span className="envelope-letter">
              <span className="letter-script">
                Arun <i>&amp;</i> Divya
              </span>
              <span className="letter-date">15 · 01 · 2027</span>
            </span>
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
            15 JANUARY 2027 <b>·</b> GURUVAYOOR
          </p>
        </section>
      ) : (
        <>
          <header className="site-header">
            <span>✧ ARUN &amp; DIVYA ✧</span>
            <a href="#invitation">EXPLORE INVITATION ↓</a>
          </header>

          <section className="name-cover page" id="invitation">
            <div className="botanical botanical-a">❧</div>
            <div className="botanical botanical-b">❧</div>

            <p className="scripture">
              With the blessings of our families
            </p>

            <p className="small-gold">
              THE WEDDING INVITATION OF
            </p>

            <h1>
              <span>Arun A</span>
              <b>♥</b>
              <span>Divya S</span>
            </h1>

            <div className="gold-rule">
              <span>✧</span>
            </div>

            <p className="date-line">15 JANUARY 2027</p>
            <p className="place-line">GURUVAYOOR, KERALA</p>

            <a className="scroll-cue" href="#family">
              SCROLL TO DISCOVER <span>↓</span>
            </a>
          </section>

          <section className="invitation-panel page" id="family">
            <div className="pink-card">
              <p className="small-gold dark">
                WITH JOYFUL HEARTS, WE INVITE YOU TO CELEBRATE
              </p>

              <h2>Arun A</h2>
              <p className="family-label">&amp;</p>
              <h2>Divya S</h2>

              <div className="ornament">❧ ✧ ❧</div>

              <p className="invite-words">
                Together with our families, we warmly invite you
                to share in the joy of our wedding celebration.
              </p>

              <div className="card-date">
                15
                <span>
                  JANUARY<br />
                  2027
                </span>
              </div>
            </div>
          </section>

          <section className="story page">
            <p className="small-gold">A NEW CHAPTER BEGINS</p>

            <h2>
              Two hearts,
              <br />
              <em>one beautiful journey</em>
            </h2>

            <div className="story-line">
              <span className="story-dot">✧</span>

              <article>
                <small>WITH LOVE</small>
                <h3>A day to remember</h3>
                <p>
                  We would be delighted to have you with us as
                  we begin this new chapter together.
                </p>
              </article>

              <span className="story-dot">♥</span>

              <article>
                <small>WITH BLESSINGS</small>
                <h3>Your presence matters</h3>
                <p>
                  Your love, blessings and good wishes will make
                  our celebration even more special.
                </p>
              </article>
            </div>
          </section>

          <section className="countdown page">
            <p className="small-gold dark">THE COUNTDOWN BEGINS</p>

            <h2>
              Until we say <em>“I do”</em>
            </h2>

            <div className="count-grid">
              <div>
                <strong>{days}</strong>
                <span>DAYS</span>
              </div>
              <div>
                <strong>{hours}</strong>
                <span>HOURS</span>
              </div>
              <div>
                <strong>{minutes}</strong>
                <span>MINUTES</span>
              </div>
              <div>
                <strong>{seconds}</strong>
                <span>SECONDS</span>
              </div>
            </div>

            <div className="count-note">
              15 January 2027 · Friday
            </div>
          </section>

          <section className="details page">
            <p className="small-gold">SAVE THE DATE</p>

            <h2>
              Wedding details
              <br />
              <em>&amp; venues</em>
            </h2>

            <div className="detail-card">
              <span className="detail-number">01</span>
              <p className="small-gold">THE WEDDING</p>
              <h3>Wedding Ceremony</h3>
              <p className="detail-date">
                Friday · 15 January 2027
              </p>
              <p>
                Guruvayoor Temple
                <br />
                <small>Guruvayoor, Kerala</small>
              </p>
              <a href={weddingMap} target="_blank" rel="noreferrer">
                VIEW TEMPLE LOCATION ↗
              </a>
            </div>

            <div className="detail-card pale">
              <span className="detail-number">02</span>
              <p className="small-gold dark">WEDDING FUNCTION</p>
              <h3>Vishnu Inn</h3>
              <p className="detail-date">
                12:10 PM – 12:30 PM
              </p>
              <p>
                East Nada
                <br />
                <small>Guruvayoor</small>
              </p>
              <a href={functionMap} target="_blank" rel="noreferrer">
                VIEW FUNCTION LOCATION ↗
              </a>
            </div>

            <div className="detail-card">
              <span className="detail-number">03</span>
              <p className="small-gold">THE RECEPTION</p>
              <h3>Reception</h3>
              <p className="detail-date">
                Sunday · 17 January 2027
              </p>
              <p>
                Sabaris Convention Centre
                <br />
                <small>Haripad, Kerala</small>
              </p>
              <p className="reception-time">
                5:00 PM onwards
              </p>
              <a href={receptionMap} target="_blank" rel="noreferrer">
                GET DIRECTIONS ↗
              </a>
            </div>
          </section>

          <section className="closing page">
            <div className="closing-flower">✿</div>

            <p className="small-gold">
              WE CAN'T WAIT TO CELEBRATE WITH YOU
            </p>

            <h2>With love,</h2>

            <div className="closing-names">
              Arun <i>&amp;</i> Divya
            </div>

            <p className="closing-date">
              15 · 01 · 2027 &nbsp; | &nbsp; 17 · 01 · 2027
            </p>

            <a href="#invitation" className="back-top">
              BACK TO TOP ↑
            </a>
          </section>
        </>
      )}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
