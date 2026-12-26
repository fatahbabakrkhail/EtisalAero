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
  ["39.7%", "31%"],
  ["11.9%", "49.6%"],
  ["48%", "61%"],
  ["81%", "55.5%"],
  ["13%", "18.5%"],
  ["62.7%", "24%"],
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
      <div className="shell network-head reveal">
        <div className="kicker">
          <span>{t.network}</span>
        </div>
        <div className="network-copy">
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
      </div>
      <div className="map reveal">
        <img className="network-globe" src="/landing/world.webp" alt="" width={1659} height={926} />
        {[...t.mapLabels,
          { label: t.serviceLabel, value: t.serviceList[1].title },
          { label: t.serviceLabel, value: t.mapLegend[1] },
        ].map(({ label, value }, i) => (
          <div
            key={value}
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
  const badge = (label: string) => (
    <div className="kicker">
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
      <Image unoptimized src={brand === "flydubai" ? "https://logo-index.com/wp-content/uploads/2026/05/flydubai.svg" : "https://commons.wikimedia.org/wiki/Special:FilePath/" + file}
        alt={brand} width={180} height={72}
        style={{ width: "clamp(110px, 13vw, 180px)", height: "64px", objectFit: "contain" }}
      />
    </span>
  ));
  return (
    <>
      <svg width="0" height="0" aria-hidden="true" style={{position:"absolute"}}>
        <defs>
          <filter id="flydubai-knockout" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 .35  0 0 0 0 .35  0 0 0 0 .35  0 0 0 1 0"/></filter>
          <filter id="dnata-knockout" colorInterpolationFilters="sRGB">
<feColorMatrix type="matrix" values="0 0 0 0 .35  0 0 0 0 .35  0 0 0 0 .35  -.2126 -.7152 -.0722 1 0"/>
<feComponentTransfer><feFuncA type="linear" slope="3" intercept="-.12"/></feComponentTransfer>
</filter>
        </defs>
      </svg>
      <div className="topline">
        {[...t.quickLinks.slice(0, 2), rtl ? "لوژستیک زمینی" : "Ground Logistics"].map((label, i) => (
          <div className="topline-item" key={i}>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d={i === 2 ? "M2 5h13v12H2z M15 9h4l3 4v4h-7 M5 17a2 2 0 1 0 4 0 M16 17a2 2 0 1 0 4 0" : quickPaths[i]} />
            </svg>
            <span>{label}</span>
          </div>
        ))}
      </div>
      <header className="nav">
        {logo}
        <nav className="navlinks" id="navlinks" aria-label={a.navigation}>
          {navigation}
        </nav>
        <Controls menu={a.menu} />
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
            {badge(t.serviceLabel)}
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
                  <div className="service-hover-blur" aria-hidden="true" />
                  <span className="service-hover-label" aria-hidden="true">
                    <span>{rtl ? "مشاهده جزئیات" : "VIEW DETAILS"}</span><span className="service-hover-arrow">↗</span>
                  </span>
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
                {rtl ? "→" : "←"}
              </button>
              <button id="next" className="round" aria-label={a.next}>
                {rtl ? "←" : "→"}
              </button>
            </div>
          </div>
        </section>
        <section className="why" id="why">
          <div className="shell">
            <div className="section-head reveal">
              <div>
                {badge(rtl ? "چرا ما — افغانستان / شبکه جهانی" : "WHY US — AFGHANISTAN / GLOBAL NETWORK")}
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
            {badge(t.process)}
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
          <div className="shell customer-head reveal">
            <div>
              {badge(t.customers)}
              <Title text={t.customerTitle} />
            </div>
            <p>{rtl ? "ما از کسب‌وکارها در بخش‌های مختلف با هماهنگی خدمات باربری و لوژستیکی پشتیبانی می‌کنیم." : "We support businesses across industries with coordinated cargo and logistics services."}</p>
          </div>
          <div className="shell">
            <Customers
              entries={t.groups}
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
              {badge(t.operations)}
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
              {badge(t.about)}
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
        <section className="block soft faq" id="faq">
          <div className="shell reveal">
            <div className="feature">
              <div className="faq-photo">
                <Photo name="operations" />
              </div>
              <div>
                {badge(t.faq)}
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
          <div className="footer-brand-block">
            <div className="footer-socials" aria-label={rtl ? "شبکه‌های اجتماعی" : "Social media"} style={{display:"flex",gap:8,marginBottom:26}}>
              <span role="img" aria-label="Facebook" title="Facebook" style={{width:44,height:44,borderRadius:"50%",background:"#fff",display:"grid",placeItems:"center",flexShrink:0}}><svg width="24" height="24" viewBox="0 0 24 24" fill="#1877F2" aria-hidden="true" style={{display:"block"}}><path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.414c0-3.025 1.792-4.697 4.533-4.697 1.313 0 2.686.236 2.686.236v2.972H15.83c-1.49 0-1.955.931-1.955 1.887v2.261h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/></svg></span>
              <span role="img" aria-label="Instagram" title="Instagram" style={{width:44,height:44,borderRadius:"50%",background:"#fff",display:"grid",placeItems:"center",flexShrink:0}}><svg width="24" height="24" viewBox="0 0 24 24" fill="#E4405F" aria-hidden="true" style={{display:"block"}}><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12s.014 3.668.072 4.948c.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24s3.668-.014 4.948-.072c4.354-.2 6.782-2.618 6.979-6.98C23.986 15.668 24 15.259 24 12s-.014-3.667-.072-4.947c-.196-4.354-2.617-6.78-6.98-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z"/></svg></span>
              <span role="img" aria-label="WhatsApp" title="WhatsApp" style={{width:44,height:44,borderRadius:"50%",background:"#fff",display:"grid",placeItems:"center",flexShrink:0}}><svg width="24" height="24" viewBox="0 0 24 24" fill="#25D366" aria-hidden="true" style={{display:"block"}}><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.372-.025-.521-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479s1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.377l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.256c.002-5.45 4.437-9.884 9.888-9.884a9.82 9.82 0 0 1 6.988 2.9 9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.877-9.885 9.877M20.465 3.48A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.478-8.42z"/></svg></span>
            </div>
            
            <h2>{rtl ? <Words text={t.footerTitle} /> : <>Your partner in aviation,<span>cargo, and logistics.</span></>}</h2>
            <p>{rtl ? "شهر نو، چهارراهی انصاری، سرک اول، عقب هوتل مرکزی، خانه ۴۲، کابل، افغانستان" : "Shahr-e-Naw, Ansari Square, 1st Street, behind Central Hotel, House No. 42, Kabul, Afghanistan"}</p>
          </div>
          <nav className="footer-links" aria-label={Footer.navigation}>
            <div className="footer-label">{rtl ? "بیشتر بدانید" : "Explore"}</div>
            {navigation}
          </nav>
          <div className="footer-contact-block">
            <div className="footer-label">{rtl ? "تماس با ما" : "Get in touch"}</div>
            {["+93 786 122 221","+93 777 790 098","+93 781 555 055"].map(phone => <a key={phone} href={"tel:"+phone.replaceAll(" ","")} dir="ltr">{phone}</a>)}
            {["sales@etisalaero.com","ops@etisalaero.com"].map(email => <a key={email} href={"mailto:"+email}>{email}</a>)}
          </div>
        </div>
        <div className="foot-index footer-middle">
          <div className="footer-watermark" aria-hidden="true">Etisal Aero</div><div className="footer-tagline">{rtl ? "هوانوردی، کارگو و لوژستیک" : "AVIATION, CARGO, AND LOGISTICS"}<span>{rtl ? "اتصال افغانستان به جهان" : "CONNECTING AFGHANISTAN TO THE WORLD."}</span></div><a className="footer-back-top" href="#home" aria-label={t.back}><svg className="footer-arrow-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></a>
          
        </div>
        <div className="foot-end">
          <span>{t.copyright}</span>
          <span>{rtl ? "توسعه‌دهنده:" : "Developed by"} <b>Abdul Fatah Babakrkhail</b></span>
        </div>
      </footer>
      <LandingEffects labels={a} rtl={rtl} />
    </>
  );
}
