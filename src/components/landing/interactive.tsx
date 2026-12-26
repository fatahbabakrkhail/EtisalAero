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

export function Controls({ menu }: { menu: string }) {
  return (
    <div className="tools">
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
  labels,
  rtl,
}: {
  entries: Entry[];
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
              {number(i + 1)}
            </div>
            <div className="customer-portrait"><Image unoptimized src={"/landing/" + customerImages[i] + ".webp"} alt="" width={800} height={800} /><h3>{entry.title}</h3><p className="customer-portrait-copy">{(rtl ? ["پیوند محصولات افغانستان با بازارهای جهانی.", "پشتیبانی از عملیات باربری شرکت‌های هوایی.", "هماهنگی لوژستیک برای پروژه‌های تجارتی و بشردوستانه."] : ["Connecting Afghan products to international markets.", "Supporting airline cargo operations.", "Coordinating logistics for commercial and humanitarian projects."])[i]}</p></div>
            <div className="customer-description"><span className="customer-description-label">{(rtl ? ["تجارت بین‌المللی", "همکاری‌های هوانوردی", "لوژستیک پروژه‌ها"] : ["International Trade", "Aviation Partnerships", "Project Logistics"])[i]}</span><p>{entry.description}</p></div>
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
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={i ? "M5 12H19 M13 6L19 12L13 18" : "M19 12H5 M11 6L5 12L11 18"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        ))}
      </div>
    </div>
  );
}
