import React from "react";
import { T, LINKS } from "../theme.js";
import { SiteNav, SiteFooter, chromeCss, useLang } from "./chrome.jsx";
import { donateCopy } from "./donateCopy.js";

/* Donations are taken by our fiscal sponsor, never by us: the button is a plain
   link to the Tessa Foundation's own PayPal donate button (LINKS.paypalDonate),
   so nothing reaches PayPal until a visitor clicks and no third-party script
   runs here. */

export default function Donate() {
  const [lang, setLang] = useLang();
  const c = donateCopy[lang];

  return (
    <div className="pg dn">
      <style>{chromeCss + `
        .dn-give{ margin-top:clamp(22px,3.5vh,32px); }
        .dn-note{ margin:16px auto 0; max-width:540px; font-size:14.5px; line-height:1.5; color:${T.cream}b0; }
        .dn-bus{ margin:0 auto; max-width:1100px; padding:clamp(26px,4vh,44px) clamp(16px,4vw,48px) 0; }
        .dn-bus img{ width:100%; height:auto; display:block; border-radius:20px; border:6px solid ${T.cream};
          box-shadow:0 22px 50px #0009; transform:rotate(-.5deg); }
        .dn-where{ list-style:none; margin-top:clamp(24px,4vh,34px); display:grid; gap:16px; }
        @media (min-width:900px){ .dn-where{ grid-template-columns:repeat(3,1fr); } }
        .dn-where li{ background:#12385A; border:2px solid ${T.cream}1f; border-top-width:7px; border-radius:18px;
          padding:clamp(20px,2.6vw,26px); }
        .dn-where h2{ font-size:clamp(25px,2.8vw,32px); margin-bottom:10px; }
        .dn-where p{ font-size:15.5px; line-height:1.5; color:${T.cream}c4; }

        .dn-check{ background:${T.marigold}; color:${T.pineDeep}; border-radius:28px;
          padding:clamp(28px,4.5vw,48px); text-align:center; transform:rotate(.4deg); }
        .dn-check h2{ font-size:clamp(30px,4.2vw,50px); margin-bottom:12px; }
        .dn-check p{ font-size:17px; font-weight:500; max-width:600px; margin:0 auto 16px; }
        .dn-check address{ font-style:normal; font-family:'Space Mono', ui-monospace, monospace; font-size:14px;
          line-height:1.6; margin-bottom:26px; }
        .dn-check .btn{ background:${T.pineDeep}; color:${T.cream}; }

        .dn-fine{ max-width:760px; margin:0 auto; text-align:center; }
        .dn-fine p{ font-size:14.5px; line-height:1.6; color:${T.cream}c4; margin-bottom:12px; }
        .dn-fine a{ color:${T.marigold}; }

        @media (prefers-reduced-motion: reduce){ .dn-bus img, .dn-check{ transform:none !important; } }
      `}</style>

      <SiteNav lang={lang} setLang={setLang} cta={c.nav_cta} ctaHref={LINKS.paypalDonate} />

      <main>
        <header className="pg-top">
          <h1 className="display">{c.title}</h1>
          <p className="pg-tagline">{c.tagline}</p>
          <div className="dn-give">
            <a className="btn big" href={LINKS.paypalDonate} rel="noopener">{c.give_btn}</a>
          </div>
          <p className="dn-note">{c.give_note}</p>
        </header>

        <figure className="dn-bus">
          <img src="/art/earth-bus-1600.webp" srcSet="/art/earth-bus-800.webp 800w, /art/earth-bus-1600.webp 1600w"
               sizes="(min-width:1100px) 1004px, 92vw" alt={c.bus_alt} width="1600" height="951"
               fetchPriority="high" decoding="async" />
        </figure>

        <section className="pg-wrap" aria-labelledby="dn-where">
          <div className="pg-label" id="dn-where">{c.where_label}</div>
          <ul className="dn-where">
            {c.where.map((w) => (
              <li key={w.h} style={{ borderTopColor: T[w.hue] }}>
                <h2 className="display">{w.h}</h2>
                <p>{w.p}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="pg-wrap" style={{ paddingTop: 0 }} aria-labelledby="dn-check">
          <div className="dn-check">
            <div className="pg-label" style={{ color: T.pineDeep }}>{c.check_label}</div>
            <h2 id="dn-check" className="display">{c.check_h}</h2>
            <p>{c.check_p}</p>
            <address>{c.check_to}<br />Tessa Horan Foundation<br />49 Country Club Rd<br />Santa Fe, NM 87507</address>
            <p>{c.ask}</p>
            <a className="btn" href={LINKS.donationMail}>{c.ask_cta}</a>
          </div>
        </section>

        <section className="pg-wrap dn-fine" style={{ paddingTop: 0 }} aria-labelledby="dn-fine">
          <div className="pg-label" id="dn-fine">{c.fine_label}</div>
          <p>{c.fine}</p>
          <p><a href={LINKS.tessa} target="_blank" rel="noopener noreferrer">{c.fine_link}</a></p>
        </section>
      </main>

      <SiteFooter footer={c.footer} give={c.give} />
    </div>
  );
}
