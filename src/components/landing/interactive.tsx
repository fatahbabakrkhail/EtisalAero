"use client";

import { useLayoutEffect, useState } from "react";
import Image from "next/image";
import type { Entry } from "./landing";
import type english from "@/i18n/messages/en.json";
import { setupMotion } from "./motion";

type Labels = typeof english.Landing.controls;
export function LandingEffects({
  labels,
  rtl,
}: {
  labels: Labels;
  rtl: boolean;
}) {
  useLayoutEffect(() => setupMotion(rtl, labels), [rtl, labels]);
  return null;
}

export function Controls({
  rtl,
  menu,
}: {
  rtl: boolean;
  menu: string;
}) {
  return (
    <div className="tools">
      <a
        className="control"
        id="lang"
        href={rtl ? "/" : "/fa"}
        lang={rtl ? "en" : "fa-AF"}
        hrefLang={rtl ? "en" : "fa-AF"}
        aria-label={rtl ? "English" : "دری"}
      >
        {rtl ? "EN" : "دری"}
      </a>
      <button
        className="control menu"
        id="menu"
        aria-expanded="false"
        aria-controls="navlinks"
        aria-label={menu}
      >
        ☰
      </button>
    </div>
  );
}

export function Picker({
  cargo,
  airlines,
  labels,
  items,
  rtl,
  action,
}: {
  cargo: string;
  airlines: string;
  labels: string[];
  items: string[][];
  rtl: boolean;
  action: string;
}) {
  const [mode, setMode] = useState(0);
  const [selection, setSelection] = useState(0);
  function choose() {
    if (mode) {
      const details =
        document.querySelectorAll<HTMLDetailsElement>("#opslist details");
      details[selection].open = true;
    } else {
      const list = document.getElementById("cards")!;
      const cards = list.querySelectorAll("article");
      list.scrollLeft =
        (rtl ? -1 : 1) *
        Math.abs(cards[selection].offsetLeft - cards[0].offsetLeft);
      cards.forEach((card, i) =>
        card.classList.toggle("chosen", i === selection),
      );
    }
  }
  return (
    <aside className="glass">
      <div className="tabs">
        {[cargo, airlines].map((label, i) => (
          <button
            key={label}
            aria-pressed={mode === i}
            onClick={() => {
              setMode(i);
              setSelection(0);
            }}
          >
            <span>{label}</span>
          </button>
        ))}
      </div>
      <div className="panel">
        <label htmlFor="pick" id="picklabel">
          {labels[mode]}
        </label>
        <select
          id="pick"
          value={selection}
          onChange={(e) => setSelection(Number(e.target.value))}
        >
          {items[mode].map((title, i) => (
            <option key={title} value={i}>
              {title}
            </option>
          ))}
        </select>
        <a id="go" href={mode ? "#operations" : "#services"} onClick={choose}>
          <span>{action}</span>
        </a>
      </div>
    </aside>
  );
}

const customerImages = ["air", "operations", "warehouse"];
export function Customers({
  entries,
  services,
  labels,
  rtl,
}: {
  entries: Entry[];
  services: string;
  labels: string[];
  rtl: boolean;
}) {
  const [index, setIndex] = useState(0);
  const number = (n: number) =>
    n.toLocaleString(rtl ? "fa" : "en", { minimumIntegerDigits: 2 });
  return (
    <div className="spot reveal">
      {entries.map(({ title }, i) => (
        <Image
          key={title}
          unoptimized
          src={"/landing/" + customerImages[i] + ".webp"}
          alt=""
          width={1400}
          height={800}
          aria-hidden={index !== i}
        />
      ))}
      <div className="customer-cards" aria-live="polite">
        {entries.map((entry, i) => (
          <div
            key={entry.title}
            className="clientBox"
            inert={index !== i}
            aria-hidden={index !== i}
          >
            <div className="client-number">
              {number(i + 1)} / {number(entries.length)}
            </div>
            <h3>{entry.title}</h3>
            <p>{entry.description}</p>
            <a href="#services" className="btn">
              {services}
            </a>
          </div>
        ))}
      </div>
      <div className="arrows">
        {labels.map((label, i) => (
          <button
            key={label}
            aria-label={label}
            onClick={() =>
              setIndex(
                (n) => (n + (i ? 1 : -1) + entries.length) % entries.length,
              )
            }
          >
            {i ? "›" : "‹"}
          </button>
        ))}
      </div>
    </div>
  );
}
