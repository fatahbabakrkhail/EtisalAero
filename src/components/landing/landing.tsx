import { Fragment } from "react";
import Image from "next/image";
import { getLocale, getMessages } from "next-intl/server";
import type english from "@/i18n/messages/en.json";
import {
  Controls,
  Picker,
  Customers,
  LandingEffects,
} from "./interactive";

type Copy = typeof english.Landing;
export type Entry = { title: string; description: string };
const photos = ["about", "air", "operations"];
const links = ["home", "services", "why", "operations", "about"] as const;
const quickPaths = [
  "M2 10l20-7-7 19-4-8-9-4z M11 14L22 3",
  "M2 7l10-5 10 5v10l-10 5-10-5z M2 7l10 5 10-5M12 12v10M7 5l10 5",
];
const notes = [
  ["63.4%", "48.24%"],
  ["18.8%", "42%"],
  ["39.44%", "70.24%"],
  ["86%", "61.88%"],
];

function Photo({ name, className }: { name: string; className?: string }) {
  return (
    <Image
      unoptimized
      width={900}
      height={650}
      className={className}
      src={"/landing/" + name + ".webp"}
      alt=""
    />
  );
}

function Words({ text, hero = false }: { text: string; hero?: boolean }) {
  return text.split("\n").map((line, i) => {
    const words = line.split(" ").map((word, j) => (
      <Fragment key={j}>
        {j > 0 ? " " : null}
        <span className="mask">
          {hero ? <b>{word}</b> : <span className="piece">{word}</span>}
        </span>
      </Fragment>
    ));
    return hero ? (
      <span key={i} className="wordrow">
        {i > 0 ? " " : null}
        {words}
      </span>
    ) : (
      <Fragment key={i}>
        {i > 0 ? <br /> : null}
        {words}
      </Fragment>
    );
  });
}
function Title({ text }: { text: string }) {
  return (
    <h2 className="heading">
      <Words text={text} />
    </h2>
  );
}
function Details({
  entry,
  group,
  open,
}: {
  entry: Entry;
  group?: string;
  open?: boolean;
}) {
  return (
    <details name={group} open={open}>
      <summary>
        <span>{entry.title}</span>
      </summary>
      <div className="answer">
        <p>{entry.description}</p>
      </div>
    </details>
  );
}
function NetworkMap({ t, rtl }: { t: Copy; rtl: boolean }) {
  const words = rtl
    ? ["مستقر در", "کابل، در پیوند", "با", "جهان."]
    : ["Based in", "Kabul. Connected", "to the", "world."];
  return (
    <section className="intro" id="intro">
      <div className="shell center reveal">
        <div className="kicker">
          <span className="index" aria-hidden="true">
            {rtl ? "بخش / ۲" : "SEC / 02"}
          </span>
          <span>{t.network}</span>
        </div>
        <h2 className="heading">
          <span>
            <Words text={words[0]} />{" "}
            <Photo className="inline-photo" name="about" />{" "}
            <Words text={words[1]} />
            <br />
            <Words text={words[2]} />{" "}
            <Photo className="inline-photo" name="air" />{" "}
            <Words text={words[3]} />
          </span>
        </h2>
        <p>{t.introCopy}</p>
      </div>
      <div className="map reveal">
        <svg
          viewBox="0 0 1440 850"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <mask id="world-dots">
              <image href="/landing/world.svg" width="1440" height="850" />
            </mask>
          </defs>
          <rect
            width="1440"
            height="850"
            fill="currentColor"
            mask="url(#world-dots)"
          />
          <g className="arcs" fill="none" strokeWidth="1.9" stroke="#125ba1">
            {[
              "M913 410 Q670 10 271 357",
              "M913 410 Q1110 185 1280 526",
              "M913 410 Q710 254 568 597",
            ].map((d) => (
              <path key={d} pathLength="1" d={d} />
            ))}
          </g>
          <g fill="#D0232C">
            <circle cx="913" cy="410" r="8" />
            <circle cx="271" cy="357" r="6" />
            <circle cx="568" cy="597" r="6" />
            <circle cx="1280" cy="526" r="6" />
          </g>
        </svg>
        {t.mapLabels.map(({ label, value }, i) => (
          <div
            key={label}
            className={i === 0 ? "mapnote hq" : "mapnote"}
            style={{ left: notes[i][0], top: notes[i][1] }}
          >
            <span>{label}</span>
            <b>
              <span>{value}</span>
            </b>
          </div>
        ))}
      </div>
      <div className="mapkey">
        {t.mapLegend.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </section>
  );
}

export async function Landing() {
  const [locale, messages] = await Promise.all([
    getLocale(),
    getMessages(),
  ]);
  const {
    Landing: t,
    AirlineOperations,
    Footer,
  } = messages as typeof english;
  const ops = [
    AirlineOperations.charter,
    AirlineOperations.ground,
    AirlineOperations.sales,
  ];
  const rtl = locale === "fa-AF",
    a = t.controls;
  const number = (i: number) =>
    (i + 1).toLocaleString(locale, { minimumIntegerDigits: 2 });
  const badge = (n: number, label: string) => (
    <div className="kicker">
      <span className="index" aria-hidden="true">
        {rtl ? "بخش / " + n.toLocaleString(locale) : "SEC / " + number(n - 1)}
      </span>
      <span>{label}</span>
    </div>
  );
  const logo = (
    <a href="#home" className="logo">
      <Image
        unoptimized
        width={130}
        height={54}
        src="/brand/logo.png"
        alt="Etisal Aero"
      />
    </a>
  );
  const navigation = links.map((key) => (
    <a key={key} href={"#" + key}>
      {t[key]}
    </a>
  ));
  const brands = [
    ["Emirates", "Emirates_Logo.svg"],
    ["Emirates SkyCargo", "Emirates_SkyCargo_Logo.svg"],
    ["flydubai", "Fly_Dubai_logo_2010_05.svg"],
    ["dnata", "Dnata_2Colour.jpg"],
  ].map(([brand, file]) => (
    <span key={brand} className="experience-brand">
      <Image unoptimized src={"https://commons.wikimedia.org/wiki/Special:FilePath/" + file}
        alt={brand} width={180} height={72}
        style={{ width: "clamp(110px, 13vw, 180px)", height: "64px", objectFit: "contain" }}
      />
    </span>
  ));
  return (
    <>
      <svg width="0" height="0" aria-hidden="true" style={{position:"absolute"}}>
        <defs>
          <filter id="flydubai-knockout" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="0 0 0 0 .35  0 0 0 0 .35  0 0 0 0 .35  .5 .5 -1 0 0" result="warm"/>
            <feComponentTransfer in="warm" result="warmInk"><feFuncA type="linear" slope="8" intercept="0"/></feComponentTransfer>
            <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 .35  0 0 0 0 .35  0 0 0 0 .35  .2126 .7152 .0722 0 0" result="light"/>
            <feComponentTransfer in="light" result="lightInk"><feFuncA type="linear" slope="8" intercept="-4"/></feComponentTransfer>
            <feComposite in="warmInk" in2="lightInk" operator="over"/>
          </filter>
          <filter id="dnata-knockout" colorInterpolationFilters="sRGB">
<feColorMatrix type="matrix" values="0 0 0 0 .35  0 0 0 0 .35  0 0 0 0 .35  -.2126 -.7152 -.0722 1 0"/>
<feComponentTransfer><feFuncA type="linear" slope="3" intercept="-.12"/></feComponentTransfer>
</filter>
        </defs>
      </svg>
      <div className="topline">
        {["operations", "services"].map((key, i) => (
          <a key={key} href={"#" + key}>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d={quickPaths[i]} />
            </svg>
            <span>{t.quickLinks[i]}</span>
          </a>
        ))}
      </div>
      <header className="nav">
        {logo}
        <nav className="navlinks" id="navlinks" aria-label={a.navigation}>
          {navigation}
        </nav>
        <Controls
          rtl={rtl}
          menu={a.menu}
        />
      </header>
      <main>
        <section className="hero" id="home">
          <div className="hero-media" aria-hidden="true">
            <video
              muted
              loop
              playsInline
              preload="metadata"
              poster="/landing/ramp.webp"
              src="/landing/ramp.mp4"
            />
          </div>
          <div className="hero-content">
            <div>
              <div className="kicker">
                <span>{t.badge}</span>
              </div>
              <h1 aria-label={t.hero.replace("\n", " ")}>
                <Words text={t.hero} hero />
              </h1>
              <p>{t.heroCopy}</p>
              <a className="btn" href="#services">
                {t.services}
              </a>
            </div>
            <Picker
              cargo={t.cargo}
              airlines={t.airlines}
              action={t.exploreService}
              labels={[a.select, a.airlineOps]}
              items={[
                t.serviceList.map((e) => e.title),
                ops.map((e) => e.title),
              ]}
              rtl={rtl}
            />
          </div>
          <div className="hero-end">
            <a href="#intro">
              <span className="scroll-icon" />
              <span>{t.explore}</span>
            </a>
            <button id="replay" aria-label={a.replay}>
              ↻
            </button>
            <button id="pause" aria-label={a.pause}>
              Ⅱ
            </button>
          </div>
        </section>
        <div className="strip">
          <div className="micro">
            <span>{t.experience}</span>
          </div>
          <div className="ticker" dir="ltr">
            <div>{brands}</div>
            <div aria-hidden="true">{brands}</div>
          </div>
        </div>
        <NetworkMap t={t} rtl={rtl} />
        <section className="services shell" id="services">
          <div className="center reveal">
            {badge(3, t.serviceLabel)}
            <Title text={t.serviceTitle} />
            <p>{t.serviceCopy}</p>
          </div>
          <div
            className="cards reveal"
            id="cards"
            aria-label={t.services}
            tabIndex={0}
          >
            {t.serviceList.map(({ title, description }, i) => (
              <article className="card" key={title}>
                <div className="card-media">
                  <small>{number(i)}</small>
                  <Photo name={"m" + i} />
                  <Photo name={"m" + i} className="color" />
                </div>
                <div className="card-body">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="slider-bar">
            <div className="slider-track" aria-hidden="true">
              <div className="slider-progress" id="progress" />
            </div>
            <div className="slider-actions">
              <button id="prev" className="round" aria-label={a.prev}>
                {rtl ? "›" : "‹"}
              </button>
              <button id="next" className="round" aria-label={a.next}>
                {rtl ? "‹" : "›"}
              </button>
            </div>
          </div>
        </section>
        <section className="why" id="why">
          <div className="shell">
            <div className="section-head reveal">
              <div>
                {badge(4, t.why)}
                <Title text={t.whyTitle} />
              </div>
              <p className="section-copy">{t.whyCopy}</p>
            </div>
            <div className="rail" id="story">
              <div className="pin">
                <div className="story-n" aria-hidden="true">
                  <div>
                    {t.reasons.map((item, i) => (
                      <span key={item.title}>{number(i)}</span>
                    ))}
                  </div>
                </div>
                <div className="frames">
                  {t.reasons.map((item, i) => (
                    <figure key={item.title}>
                      <Photo name={["air", "warehouse", "about"][i]} />
                      <figcaption>{item.description}</figcaption>
                    </figure>
                  ))}
                </div>
                <div id="whylist">
                  {t.reasons.map((item, i) => (
                    <button key={item.title} aria-pressed={i === 0}>
                      {item.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="block process2" id="process">
          <div className="shell">
            {badge(5, t.process)}
            <Title text={t.processTitle} />
            <div className="rail" id="sequence">
              <div className="pin three">
                {t.steps.map((step, i) => (
                  <article key={step.title}>
                    <div className="step">
                      <span>{step.label}</span>
                    </div>
                    <Photo name={photos[i]} />
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="block soft clients" id="clients">
          <div className="center reveal">
            {badge(7, t.customers)}
            <Title text={t.customerTitle} />
          </div>
          <div className="shell">
            <Customers
              entries={t.groups}
              services={t.services}
              labels={[a.backClient, a.nextClient]}
              rtl={rtl}
            />
          </div>
        </section>
        <section className="ops shell" id="operations">
          <div className="ops-layout reveal">
            <div className="ops-photo">
              <Photo name="operations" />
            </div>
            <div>
              {badge(8, t.operations)}
              <Title text={t.opsTitle} />
              <p className="section-copy">{t.opsCopy}</p>
              <div id="opslist" className="why-list">
                {ops.map((entry, i) => (
                  <Details
                    key={entry.title}
                    entry={entry}
                    group="opslist"
                    open={i === 0}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="about" id="about">
          <div className="shell about-grid reveal">
            <div>
              {badge(9, t.about)}
              <Title text={t.aboutTitle} />
              <p>{t.aboutCopy}</p>
              <div className="about-line">{t.partnerFull}</div>
            </div>
          </div>
          <div className="shell facts reveal">
            {t.facts.map((f) => (
              <div key={f.label}>
                <b>
                  <span>{f.value}</span>
                </b>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
          <div id="cinema" className="rail">
            <div className="pin">
              <div className="film">
                <video
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster="/landing/lift.webp"
                  src="/landing/lift.mp4"
                  aria-hidden="true"
                />
                <div className="caption">
                  <div className="micro">{t.filmLabel}</div>
                  <span>{t.filmCaption}</span>
                </div>
                <button id="filmplay" aria-label={a.pauseFilm}>
                  Ⅱ
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="block newsroom" id="guides">
          <div className="shell reveal">
            {badge(10, t.guides)}
            <Title text={t.guidesTitle} />
            <div className="three guide" id="reader">
              {t.articles.map((entry, i) => (
                <article key={entry.title}>
                  <Photo name={["air", "warehouse", "operations"][i]} />
                  <Details entry={entry} />
                </article>
              ))}
            </div>
          </div>
          <div className="arrows">
            <button id="backGuide" aria-label={a.backGuide}>
              ‹
            </button>
            <button id="nextGuide" aria-label={a.nextGuide}>
              ›
            </button>
          </div>
        </section>
        <section className="block soft faq" id="faq">
          <div className="shell reveal">
            <div className="feature">
              <div className="faq-photo">
                <Photo name="operations" />
              </div>
              <div>
                {badge(11, t.faq)}
                <Title text={t.faqTitle} />
                {t.questions.map((entry) => (
                  <Details key={entry.title} entry={entry} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="footer-top">
          <div>
            {logo}
            <h2>
              <Words text={t.footerTitle} />
            </h2>
          </div>
          <nav className="footer-links" aria-label={Footer.navigation}>
            {navigation}
          </nav>
        </div>
        <div className="foot-index">
          {["intro", "process", "clients", "guides", "faq"].map(
            (key, i) => (
              <a key={key} href={"#" + key}>
                {t.index[i]}
              </a>
            ),
          )}
        </div>
        <div className="foot-end">
          <span>{t.copyright}</span>
          <a href="#home">{t.back}</a>
        </div>
      </footer>
      <LandingEffects labels={a} rtl={rtl} />
    </>
  );
}
