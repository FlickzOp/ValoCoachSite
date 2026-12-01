import { useEffect, useState } from "react";
import { isDiscordInvite, sessions, site, splitPrice } from "./config.js";
import { DiscordIcon } from "./icons.jsx";
import { useCopy } from "./useCopy.js";

const faqs = [
  {
    q: "How do I book?",
    a: `Add ${site.username} on Discord and send the booking message. We'll confirm a time there. Payment details are shared once the slot is locked.`,
  },
  {
    q: "What packages do you offer?",
    a: "There are three options: ₹499 for a one-hour live session or one VOD review; ₹999 for a one-hour live session plus two VOD reviews; and ₹1,499 for a week of coaching with an aim routine, theory sessions, live coaching, and two VOD reviews.",
  },
  {
    q: "How do VOD reviews work?",
    a: "Share your match recording or a supported video link on Discord. We will review key rounds, identify recurring mistakes, and give you practical points to work on.",
  },
  {
    q: "Do you guarantee a rank-up?",
    a: "No. We work on the habits that show up in your games. Anyone promising a rank for a fee is selling something else.",
  },
  {
    q: "Which ranks do you take?",
    a: "Message me your rank and role. If I'm not the right coach for where you are, I'll say so.",
  },
  {
    q: "What should I have ready?",
    a: "Discord is enough to start. A mic helps. A short clip or VOD helps more, but you don't need one for the first message.",
  },
  {
    q: "Are you with Riot?",
    a: "No. This is independent coaching. Valorant is a trademark of Riot Games. Not affiliated with Riot or Discord.",
  },
];

function PriceFigure({ price, className }) {
  const { symbol, amount } = splitPrice(price);
  return (
    <p className={className}>
      {symbol ? <span>{symbol}</span> : null}
      {amount}
    </p>
  );
}

export default function App() {
  const inviteReady = isDiscordInvite(site.discord);
  const { toast, copy } = useCopy();
  const packages = [
    {
      id: "starter",
      price: "₹499",
      name: "Starter",
      subtitle: "Pick your focus",
      description: "A focused session to identify the biggest improvement area.",
      features: ["Choose one: 1-hour live coaching session OR one VOD review", "Actionable feedback and next steps"],
      tag: "Best to try",
    },
    {
      id: "plus",
      price: "₹999",
      name: "Performance",
      subtitle: "Build better habits",
      description: "Live coaching backed by match analysis.",
      features: ["1-hour live coaching session", "2 VOD reviews", "Personalised improvement points"],
      tag: "Most popular",
    },
    {
      id: "weekly",
      price: "₹1,499",
      name: "Weekly Intensive",
      subtitle: "A full week of structure",
      description: "A guided week focused on consistency and decision-making.",
      features: ["Personalised aim routine", "Theory sessions", "Live coaching", "2 VOD reviews"],
      tag: "Best value",
    },
  ];
  const [selectedPackageId, setSelectedPackageId] = useState("plus");
  const selectedPackage = packages.find((item) => item.id === selectedPackageId) ?? packages[1];
  const message = `Hey ${site.username} — I'd like to book the ${selectedPackage.name} package (${selectedPackage.price}).\n\nRank:\nRole / Main agents:\nServer:\nAvailability:\nWhat I want to improve:\n`;
  const year = new Date().getFullYear();

  useEffect(() => {
    document.title = `${site.username} · Valorant coaching · Packages from ₹499`;
  }, []);

  function copyUsername() {
    copy(
      site.username,
      `Copied ${site.username}. Add me on Discord.`,
      `Username is ${site.username}. Select it and copy.`
    );
  }

  function copyBooking() {
    copy(message, "Copied. Paste it in Discord.", "Select the message above and copy it.");
  }

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header>
        <div className="header-inner wrap">
          <a className="logo" href="#top">
            <span className="logo-mark" aria-hidden="true" />
            <span>{site.name}</span>
          </a>
          <nav aria-label="Page">
            <a href="#sessions">Session</a>
            <a href="#price">Price</a>
            <a href="#discord">Discord</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a className="pill" href="#price">Packages from ₹499</a>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="watermark" aria-hidden="true">1000</div>
          <div className="hero-grid wrap">
            <div>
              <p className="kicker"><span className="dot" aria-hidden="true" /> Sessions open</p>
              <h1>Train with<br />intent. Play with<br /><em>clarity.</em></h1>
              <p className="lede">
                Private sessions, one player at a time. <strong>Packages from ₹499</strong>.
                Choose a coaching option, then add me on Discord — <strong>{site.username}</strong> — to book.
              </p>
              <div className="hero-tags" aria-label="Coaching focus">
                <span>1:1 coaching</span>
                <span>Role-specific</span>
                <span>Practical drills</span>
              </div>
              <div className="actions">
                <button className="btn btn-discord" type="button" onClick={copyUsername}>
                  <DiscordIcon />
                  Copy {site.username}
                </button>
                <a className="btn btn-ghost" href="#sessions">What's in a session</a>
              </div>
            </div>

            <article className="ticket" aria-label="Valorant coaching packages">
              <div className="ticket-top">
                <span>Admit one</span>
                <span className="stamp">Open</span>
              </div>
              <p className="ticket-kicker">Coaching packages from</p>
              <PriceFigure className="ticket-price" price="₹499" />
              <p className="ticket-sub">Three ways to level up · one player</p>
              <div className="rip">
                <div className="ticket-foot">
                  <a href="#discord">Discord · {site.username}</a>
                  <span>INR</span>
                </div>
                <div className="barcode" aria-hidden="true" />
              </div>
            </article>
          </div>
        </section>

<section className="about-section" id="about">
  <div className="wrap about-grid">
    <div className="about-visual">
      <div className="about-rank-card">
        <span className="about-label">PEAK COMPETITIVE RANK</span>
        <strong>IMMORTAL</strong>
        <span className="about-rank-line"></span>
        <span className="about-small">THE GRIND NEVER STOPS.</span>
      </div>
      <div className="about-stats">
        <div>
          <strong>2K+</strong>
          <span>Hours played</span>
        </div>
        <div>
          <strong>IMM</strong>
          <span>Peak rank</span>
        </div>
      </div>
    </div>

    <div className="about-content">
      <p className="index">01 — The player behind the coaching</p>
      <h2>
        I'm not just teaching
        <em> the game.</em>
        I'm chasing the same dream.
      </h2>

      <p>
        I'm a competitive VALORANT player with a peak rank
        of Immortal, currently working towards my goal of
        becoming a professional esports player.
      </p>

      <p>
        My journey has taken me beyond ranked games into
        organised team environments, competitive scrims
        and open qualifier tournaments. I've experienced
        the discipline, preparation and pressure that come
        with playing competitively.
      </p>

      <p>
        I believe improvement goes beyond aim. Game sense,
        positioning, decision-making, communication and
        consistency are what separate a good player from
        a great one.
      </p>

      <p>
        Through coaching, I want to share what I've learned,
        help players recognise their mistakes and build
        habits that translate into better performances.
      </p>

      <div className="about-highlight">
        <span>THE BIGGER PICTURE</span>
        <h3>
          I'm building players while building my own
          path to the professional stage.
        </h3>
      </div>

      <a href="#price" className="btn btn-ghost">
        Let's work on your game
      </a>
    </div>
  </div>
</section>


        <section className="block" id="sessions">
          <div className="wrap">
            <p className="index">01 — The session</p>
            <h2>What we'll train.</h2>
            <p className="lede" style={{ marginTop: "1rem" }}>
              A session has one job: you leave with something you can feel in the next game. Not a lecture. Not a rank promise.
            </p>
            <ul className="train-list">
              {sessions.map((item) => (
                <li key={item.n}>
                  <span>{item.n}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="wrap">
          <figure className="pull">
            <blockquote>No rank promises.<br />Just a <em>cleaner</em> next game.</blockquote>
          </figure>
        </div>

        <section className="packages-section" id="price">
          <div className="wrap packages-wrap">
            <div className="packages-heading">
              <div>
                <p className="index">02 — Coaching packages</p>
                <h2>Choose your<br /><em>game plan.</em></h2>
              </div>
              <p className="lede">Start with a single session or commit to a structured week. Select a package and your Discord booking message will be prepared for you.</p>
            </div>
            <div className="package-grid">
              {packages.map((item) => (
                <article className={`package-card ${selectedPackageId === item.id ? "is-selected" : ""} ${item.id === "plus" ? "is-featured" : ""}`} key={item.id}>
                  <div className="package-card-top">
                    <span className="package-tag">{item.tag}</span>
                    {selectedPackageId === item.id ? <span className="selected-mark">Selected</span> : null}
                  </div>
                  <p className="package-eyebrow">{item.subtitle}</p>
                  <h3>{item.name}</h3>
                  <p className="package-price">{item.price}</p>
                  <p className="package-description">{item.description}</p>
                  <ul>
                    {item.features.map((feature) => <li key={feature}>{feature}</li>)}
                  </ul>
                  <button className={`btn ${selectedPackageId === item.id ? "btn-discord" : "btn-ghost"} package-select`} type="button" onClick={() => setSelectedPackageId(item.id)}>
                    {selectedPackageId === item.id ? "Package selected" : "Choose package"}
                  </button>
                </article>
              ))}
            </div>
            <p className="package-footnote">All coaching is personalised. No rank-up guarantees, account sharing, boosting, or cheats.</p>
          </div>
        </section>

        <section className="block" id="discord">
          <div className="discord-grid wrap">
            <div>
              <p className="index">03 — Discord</p>
              <h2 className="username">{site.username}</h2>
              <p className="lede" style={{ marginTop: "1rem" }}>
                Add this username on Discord, then send your rank, role, and what you want fixed. That's the booking.
              </p>
              <div className="actions">
                <button className="btn btn-discord" type="button" onClick={copyUsername}>
                  <DiscordIcon />
                  Copy username
                </button>
                {inviteReady ? (
                  <a className="btn btn-ghost" href={site.discord} target="_blank" rel="noopener noreferrer">
                    Join the server
                  </a>
                ) : null}
              </div>
              {inviteReady ? (
                <p className="invite-url">
                  <a href={site.discord} target="_blank" rel="noopener noreferrer">{site.discord}</a>
                </p>
              ) : null}
            </div>

            <div className="panel">
              <ol className="steps">
                <li>
                  <span className="num">1</span>
                  <div>
                    <b>Add me</b>
                    <p className="fine" style={{ marginTop: "0.15rem" }}>Discord → Add Friend → {site.username}.</p>
                  </div>
                </li>
                <li>
                  <span className="num">2</span>
                  <div>
                    <b>Send this</b>
                    <p className="fine" style={{ marginTop: "0.15rem" }}>Rank, role, and the one thing you want fixed.</p>
                  </div>
                </li>
                <li>
                  <span className="num">3</span>
                  <div>
                    <b>Lock it</b>
                    <p className="fine" style={{ marginTop: "0.15rem" }}>We confirm your selected {selectedPackage.name} package ({selectedPackage.price}) and lock a time.</p>
                  </div>
                </li>
              </ol>
              <pre className="sheet">{message}</pre>
              <button className="btn btn-ghost" type="button" onClick={copyBooking}>Copy booking message</button>
            </div>
          </div>
        </section>

        <section className="block" id="faq" style={{ paddingTop: 0 }}>
          <div className="faq-grid wrap">
            <div>
              <p className="index">04 — Questions</p>
              <h2>Before you book.</h2>
            </div>
            <div className="faq-list">
              {faqs.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-inner wrap">
          <span>{site.name}</span>
          <span>Discord · {site.username} · Packages from ₹499</span>
          <span>© {year}</span>
        </div>
      </footer>

      <div className="dock">
        <div>
          <strong>{selectedPackage.price}</strong>
          <span>{selectedPackage.name} package</span>
        </div>
        <button className="btn btn-discord" type="button" onClick={copyUsername}>Copy Discord</button>
      </div>

      {toast ? <div className="toast" role="status">{toast}</div> : null}
    </>
  );
}
