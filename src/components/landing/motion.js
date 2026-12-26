import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Mounted once per page. Keep listeners and animation state local to the page.
export function setupMotion(rtl, labels) {
  const controller = new AbortController();
  const listen = (target, event, fn) =>
    target?.addEventListener(event, fn, { signal: controller.signal });
  const $ = (id) => document.getElementById(id);
  const nav = $("navlinks"),
    menu = $("menu"),
    cards = $("cards");
  const q = (s) => document.querySelector(s),
    all = (s) => [...document.querySelectorAll(s)],
    heroVideo = q("#home video"),
    movie = q("#cinema video"),
    reduce = matchMedia("(prefers-reduced-motion: reduce)"),
    clamp = (n) => Math.max(0, Math.min(1, n));
  let paused = reduce.matches,
    filmPaused = false,
    chapter = -1,
    inside = false,
    runId = 0;
  function play(video, on) {
    video.playbackRate = video === heroVideo ? 0.74 : 0.62;
    if (!on || document.hidden) {
      video.pause();
      return;
    }
    video.muted = true;
    video.play().catch(() => {});
  }
  function sync() {
    play(heroVideo, !paused && q("#home").getBoundingClientRect().bottom > 0);
    play(movie, inside && !paused && !filmPaused);
    document.body.classList.toggle("paused", paused);
    $("pause").textContent = paused ? "▶" : "Ⅱ";
    $("pause").setAttribute("aria-label", paused ? labels.play : labels.pause);
    $("filmplay").textContent = filmPaused || paused ? "▶" : "Ⅱ";
    $("filmplay").setAttribute(
      "aria-label",
      filmPaused || paused ? labels.playFilm : labels.pauseFilm,
    );
  }
  listen($("pause"), "click", () => {
    paused = !paused;
    restartMotion();
  });
  listen($("filmplay"), "click", () => {
    if (paused) {
      paused = false;
      filmPaused = false;
      restartMotion();
    } else {
      filmPaused = !filmPaused;
      sync();
    }
  });
  listen($("replay"), "click", () => {
    if (paused) {
      paused = false;
      restartMotion();
    }
    heroVideo.currentTime = 0;
    sync();
    heroEntrance();
  });
  function setMenu(open) {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.textContent = open ? "×" : "☰";
  }
  listen(menu, "click", () => setMenu(!nav.classList.contains("open")));
  listen(nav, "click", () => setMenu(false));
  listen(document, "keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      menu.focus();
    }
  });
  function updateSlider() {
    const max = cards.scrollWidth - cards.clientWidth,
      pos = Math.abs(cards.scrollLeft),
      w = (cards.clientWidth / cards.scrollWidth) * 100;
    document.getElementById("prev").disabled = pos < 4;
    document.getElementById("next").disabled = pos > max - 4;
    const prog = document.getElementById("progress");
    prog.style.width = w + "%";
    prog.style.transform =
      "translateX(" +
      (((max ? pos / max : 0) * (100 - w)) / w) * 100 * (rtl ? -1 : 1) +
      "%)";
  }
  function shift(dir) {
    const step = cards.firstElementChild.getBoundingClientRect().width + 16;
    cards.scrollBy({
      left: step * dir * (rtl ? -1 : 1),
      behavior: reduce.matches || paused ? "instant" : "smooth",
    });
  }
  listen($("prev"), "click", () => shift(-1));
  listen($("next"), "click", () => shift(1));
  listen(cards, "scroll", updateSlider);
  listen(window, "resize", updateSlider);
  function guide(d) {
    let r = $("reader"),
      step = r.children[1].offsetLeft - r.children[0].offsetLeft;
    let j =
      (Math.abs(r.scrollLeft) >= r.scrollWidth - r.clientWidth - 2
        ? Math.ceil((r.scrollWidth - r.clientWidth) / Math.abs(step))
        : Math.round(r.scrollLeft / step)) + d;
    const last = Math.ceil((r.scrollWidth - r.clientWidth) / Math.abs(step));
    if (j < 0) j = last;
    if (j > last) j = 0;
    r.scrollTo({
      left: j * step,
      behavior: reduce.matches || paused ? "instant" : "smooth",
    });
  }
  listen($("backGuide"), "click", () => guide(-1));
  listen($("nextGuide"), "click", () => guide(1));
  function numbers() {
    const id = ++runId,
      start = performance.now();
    function tick(now) {
      if (id !== runId) return;
      let p = reduce.matches || paused ? 1 : clamp((now - start) / 1450);
      all(".facts b span")
        .slice(0, 2)
        .forEach(
          (n, i) =>
            (n.textContent =
              Math.round((1 - (1 - p) ** 3) * (i ? 6 : 10)).toLocaleString(
                rtl ? "fa" : "en",
              ) + (i ? "" : "+")),
        );
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  const story = $("story"),
    cinema = $("cinema"),
    strip = q(".frames"),
    num = q(".story-n"),
    steps = all("#sequence article");
  const isNarrow = matchMedia("(max-width:820px)"),
    bar = q("header.nav");
  gsap.registerPlugin(ScrollTrigger);
  const mayMove = () => !paused && !reduce.matches;
  let ctx,
    heroTL,
    firstRun = true,
    heroIn = true,
    raf = 0,
    lastHeader = -1;
  // Reference: two complete layers, one scroll-driven timeline.
  const utility = q(".topline");
  const page = q("main").parentElement;
  const heroBar = bar.cloneNode(true);
  heroBar.classList.remove("solid");
  heroBar.classList.add("nav-outgoing");
  heroBar.removeAttribute("id");
  heroBar.querySelectorAll("[id]").forEach(el => el.removeAttribute("id"));
  bar.after(heroBar);
  const headerState = { progress: 0 };
  const originalStyles = [bar, utility].map(el => el.getAttribute("style"));
  const utilityHeight = () => parseFloat(getComputedStyle(utility).minHeight) || 42;
  Object.assign(heroBar.style, {position:"fixed", inset:"0 0 auto", width:"100%", margin:"0", zIndex:"20", transition:"none"});
  Object.assign(bar.style, {position:"fixed", inset:"0 0 auto", width:"100%", margin:"0", transition:"none"});
  // Keep the original utility element in flow, clipping it without shifting page height.
  function paintHeader() {
    const p = headerState.progress;
    const h = utilityHeight();
    const remaining = h * (1-p);
    const fixed = p >= .5;
    const mobile = isNarrow.matches;
    const useReal = true;
    utility.style.clipPath = "inset(0 0 " + (p*100) + "% 0)";
    utility.style.transform = "translateY(" + scrollY + "px)";
    utility.style.position = "relative";
    utility.style.zIndex = "21";
    utility.style.pointerEvents = "none";
    heroBar.style.top = remaining + "px";
    heroBar.style.transform = "translateY(" + (-p*100) + "%)";
    heroBar.style.opacity = String(1-p);
    heroBar.style.visibility = mobile || p >= .999 || p <= .001 ? "hidden" : "visible";
    heroBar.inert = useReal;
    heroBar.setAttribute("aria-hidden", String(useReal));
    bar.classList.toggle("solid", !mobile || fixed);
    bar.style.top = (mobile && !fixed ? remaining : 0) + "px";
    bar.style.transform = mobile ? "" : "translateY(" + (-(1-p)*100) + "%)";
    bar.style.opacity = mobile ? "1" : String(p);
    bar.style.visibility = mobile || p > .001 ? "visible" : "hidden";
    bar.inert = !useReal;
    // At the top, use the real interactive transparent header.
    if (!mobile && (p <= .001)) {
      bar.classList.remove("solid");
      bar.style.top = remaining + "px";
      bar.style.transform = "translateY(" + (-p*100) + "%)";
      bar.style.opacity = String(1-p);
      bar.style.visibility = "visible";
      bar.inert = false;
      heroBar.style.visibility = "hidden";
      heroBar.inert = true;
    }
  }
  // Clone links can navigate; all other controls stay on the real header.
  heroBar.addEventListener("click", e => {
    const link = e.target.closest("a");
    if (!link) e.preventDefault();
  }, {signal: controller.signal});
  const headerTween = gsap.to(headerState, {
    progress: 1, ease: "none", duration: 1, onUpdate: paintHeader,
    scrollTrigger: {trigger: page, start: "clamp(top bottom)", end: "clamp(1.5% top)", scrub: .8}
  });
  function header() {
    if (!mayMove()) {
      headerState.progress = scrollY > utilityHeight() ? 1 : 0;
      paintHeader();
    } else if (isNarrow.matches || scrollY === 0) {
      paintHeader();
    }
  }
  function renderGallery(progress) {
    const n = strip.children.length - 1,
      p = clamp((progress - 0.055) / 0.89) * n;
    const current = Math.round(p),
      cursor = mayMove() ? p : current;
    if (current !== chapter) {
      chapter = current;
      [...strip.children].forEach((figure, i) => {
        figure.setAttribute(
          "aria-hidden",
          String(i !== current && !reduce.matches),
        );
        $("whylist").children[i].setAttribute("aria-pressed", current === i);
      });
    }
    const spacing = strip.offsetHeight + (isNarrow.matches ? 10 : 16);
    for (let i = 0; i <= n; i++)
      strip.children[i].style.transform =
        "translate3d(0," + ((i - cursor) * spacing).toFixed(2) + "px,0)";
    const t = clamp(((cursor % 1) - 0.21) / 0.58),
      wheel = Math.floor(cursor) + t * t * (3 - 2 * t);
    num.firstElementChild.style.transform =
      "translate3d(0," + (-wheel * 100) / (n + 1) + "%,0)";
  }
  // Smooth only small scroll deltas. Anchor jumps and resizes should settle immediately.
  let lastTick = 0,
    previousY,
    progress = [],
    prevHeight = 0;
  function followScroll(rect) {
    const height = innerHeight,
      mobile = isNarrow.matches,
      now = performance.now(),
      pin = story.firstElementChild;
    const jump =
      previousY === undefined ||
      Math.abs(scrollY - previousY) > height * 1.4 ||
      prevHeight !== height;
    previousY = scrollY;
    prevHeight = height;
    const dt = Math.min(44, Math.max(5, now - lastTick));
    lastTick = now;
    const gallery = clamp(
      (parseFloat(getComputedStyle(pin).top) -
        story.getBoundingClientRect().top) /
        Math.max(1, story.offsetHeight - pin.offsetHeight),
    );
    const workflow = -$("process").getBoundingClientRect().top / height;
    const film = clamp(-rect.top / Math.max(1, (rect.height - height) * 0.83));
    const follow = (index, target, speed) => {
      const old = progress[index];
      let value =
        jump || old === undefined
          ? target
          : old + (target - old) * (1 - Math.exp(-dt / speed));
      if (Math.abs(value - target) < 0.00025) value = target;
      else updateScene();
      progress[index] = value;
      return value;
    };
    const a = follow(0, gallery, 75),
      b = follow(1, Math.min(1.7, Math.max(-0.25, workflow)), 70),
      c = follow(2, film, 66);
    renderGallery(a);
    if (!mobile)
      steps.forEach((card, i) => {
        const start = [-0.23, 0.36, 0.99][i],
          end = [0.52, 1.06, 1.68][i],
          p = clamp((b - start) / (end - start));
        card.style.opacity = String(p);
        card.style.transform =
          "translate3d(0," + ((1 - p) * 112 * (i + 1)).toFixed(2) + "px,0)";
        card.style.setProperty("--pct", p);
      });
    cinema.style.setProperty(
      "--filmX",
      ((mobile ? 7 : 20) * (1 - c)).toFixed(3) + "%",
    );
    cinema.style.setProperty(
      "--filmY",
      ((mobile ? 13 : 15) * (1 - c)).toFixed(3) + "%",
    );
  }
  function scrollScene() {
    header();
    const rect = cinema.getBoundingClientRect(),
      v = rect.top < innerHeight && rect.bottom > 0,
      h = q("#home").getBoundingClientRect().bottom > 0;
    if (inside !== v || h !== heroIn) {
      inside = v;
      heroIn = h;
      sync();
    }
    if (mayMove()) followScroll(rect);
    else if (!reduce.matches) {
      const pin = story.firstElementChild;
      renderGallery(
        (parseFloat(getComputedStyle(pin).top) -
          story.getBoundingClientRect().top) /
          Math.max(1, story.offsetHeight - pin.offsetHeight),
      );
    }
  }
  function updateScene() {
    if (!raf)
      raf = requestAnimationFrame(() => {
        raf = 0;
        scrollScene();
      });
  }
  function heroEntrance() {
    if (heroTL) {
      heroTL.revert();
      heroTL = null;
    }
    if (!mayMove()) return;
    heroTL = gsap.timeline({
      defaults: { ease: "power3.out", duration: 0.82 },
    });
    heroTL
      .fromTo(
        ".hero .kicker",
        { opacity: 0, y: 32 },
        { opacity: 1, y: 0 },
        0.04,
      )
      .fromTo(
        "h1 .wordrow b",
        { opacity: 0, y: () => Math.min(70, innerWidth * 0.07) },
        { opacity: 1, y: 0, stagger: 0.085, duration: 0.83 },
        0.19,
      )
      .fromTo(
        ".hero-content>div>p",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0 },
        0.87,
      )
      .fromTo(
        ".hero-content>div>.btn",
        { opacity: 0, y: 46 },
        { opacity: 1, y: 0 },
        1.12,
      )
      .fromTo(
        ".glass",
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 0.94 },
        1.39,
      )
      .fromTo(
        ".hero-end a",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.62 },
        1.61,
      );
  }
  function terminateMotion() {
    if (ctx) {
      ctx.revert();
      ctx = null;
    }
    if (heroTL) {
      heroTL.revert();
      heroTL = null;
    }
    ++runId;
  }
  function startMotion() {
    const mobile = isNarrow.matches;
    const fromY = (n) => (mobile ? Math.round(n * 0.55) : n);
    chapter = -1;
    lastHeader = -1;
    previousY = undefined;
    progress = [];
    steps.forEach((e) => {
      e.style.removeProperty("opacity");
      e.style.removeProperty("transform");
    });
    if (!mayMove()) {
      all(".frames figure").forEach((e) =>
        e.setAttribute("aria-hidden", "false"),
      );
      cinema.style.setProperty("--filmX", "0%");
      cinema.style.setProperty("--filmY", "0%");
      steps.forEach((el) => el.style.setProperty("--pct", "1"));
      scrollScene();
      numbers();
      return;
    }
    cinema.style.removeProperty("--filmX");
    cinema.style.removeProperty("--filmY");

    ctx = gsap.context(() => {
      function enter(
        target,
        dy = 70,
        delay = 0,
        stagger = 0,
        anchor = null,
        threshold = 91,
        duration = 0.86,
      ) {
        const list = gsap.utils.toArray(target);
        if (!list.length) return;
        const trigger = anchor || list[0];
        if (
          trigger.getBoundingClientRect().bottom < 0 ||
          (!firstRun &&
            trigger.getBoundingClientRect().top < innerHeight * 0.96)
        )
          return;
        return gsap.fromTo(
          list,
          { opacity: 0, y: fromY(dy) },
          {
            opacity: 1,
            y: 0,
            stagger,
            duration,
            delay,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger,
              start: "top " + threshold + "%",
              once: true,
              invalidateOnRefresh: false,
            },
          },
        );
      }
      for (const section of all("main section:not(.hero)")) {
        const badge = section.querySelector(".kicker"),
          title = section.querySelector(".heading");
        if (!title) continue;
        const compact = section.matches("#why,#operations,#faq");
        if (badge) enter(badge, compact ? 42 : 70, 0, 0, badge, 94);
        if (section.id === "faq") enter(title, 60, 0.09);
        else
          enter(
            title.querySelectorAll(".piece"),
            80,
            0.08,
            0.047,
            title,
            93,
            0.88,
          );
        const copy = section.querySelector(
          ".section-copy,.center p:not(:has(.btn)),.feature>div>p,.about-grid p",
        );
        if (copy) enter(copy, compact ? 50 : 70, 0.16, 0, copy, 94);
      }
      enter(".strip .micro", 80);
      enter(".strip .ticker>div>span", 90, 0.09, 0.038, q(".ticker"));
      enter("#intro .inline-photo", 50, 0.17, 0.1, q("#intro .heading"));
      enter(".map", 100, 0, 0, q(".map"), 96, 1.03);
      gsap.fromTo(
        ".map .arcs path",
        { strokeDashoffset: 1, strokeDasharray: 1 },
        {
          strokeDashoffset: 0,
          duration: 1.45,
          ease: "power2.inOut",
          stagger: 0.12,
          scrollTrigger: { trigger: ".map", start: "top 83%", once: true },
        },
      );
      gsap.fromTo(
        ".mapnote",
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.75,
          stagger: 0.13,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: ".map", start: "top 78%", once: true },
        },
      );
      enter(".mapkey span", 32, 0, 0.08, q(".mapkey"));
      enter("#cards", 100, 0, 0, cards, 94, 0.92);
      enter(".slider-bar", 48);
      enter(".frames", 100, 0, 0, story, 88);
      enter("#whylist button", 44, 0.16, 0.09, story, 88);
      if (mobile)
        steps.forEach((e) => {
          e.style.setProperty("--pct", "1");
          enter(e, 94, 0, 0, e, 93);
        });
      enter("#clients .spot", 100, 0, 0, q(".spot"), 94);
      enter(".ops-photo", 80);
      enter("#opslist details", 55, 0.1, 0.075, q("#opslist"));
      enter(".about-line", 54, 0.18);
      enter(".facts>div", 100, 0.06, 0.085, q(".facts"));
      ScrollTrigger.create({
        trigger: ".facts",
        start: "top 89%",
        once: true,
        onEnter: numbers,
      });
      enter("#reader article", 120, 0, 0.13, $("reader"), 94, 0.95);
      enter("#guides .arrows", 46);
      enter(".faq-photo", 0, 0, 0, q(".faq-photo"), 96, 0.95);
      gsap.fromTo(
        ".faq-photo img",
        { yPercent: -7 },
        {
          yPercent: 7,
          ease: "none",
          scrollTrigger: {
            trigger: ".faq-photo",
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        },
      );
      all("#faq details").forEach((e, i) =>
        enter(e, 100, 0.045 * i, 0, e, 93, 0.82),
      );
      enter(".footer-top", 100, 0.03, 0, q(".footer"));
      enter(".foot-index", 100, 0.16, 0, q(".footer"), 82);
      enter(".foot-end", 66, 0.25, 0, q(".footer"), 82);
    });
    ScrollTrigger.refresh();
    scrollScene();
  }
  function restartMotion() {
    terminateMotion();
    startMotion();
    sync();
  }
  listen(window, "scroll", updateScene);
  listen(window, "resize", updateScene);
  listen(window, "pageshow", () => {
    scrollScene();
    sync();
  });
  listen(isNarrow, "change", restartMotion);
  listen(reduce, "change", () => {
    paused = reduce.matches;
    restartMotion();
  });
  listen(document, "visibilitychange", sync);
  listen(document, "focusin", (e) => {
    lastHeader = -1;
    header();
    if (!mayMove()) return;
    if (e.target.closest(".hero")) heroTL?.progress(1);
    ScrollTrigger.getAll().forEach((t) => {
      if (
        t.vars.once &&
        t.animation?.targets().some((el) => el.contains?.(e.target))
      )
        t.animation.progress(1);
    });
  });
  listen(document, "focusout", () => {
    lastHeader = -1;
    updateScene();
  });

  all("#whylist button").forEach((button, i, buttons) =>
    listen(button, "click", () => {
      const pin = story.firstElementChild;
      const top =
        scrollY +
        story.getBoundingClientRect().top -
        parseFloat(getComputedStyle(pin).top);
      window.scrollTo({
        top:
          top +
          (story.offsetHeight - pin.offsetHeight) *
            (0.055 + (0.89 * i) / (buttons.length - 1)),
        behavior: mayMove() ? "smooth" : "instant",
      });
    }),
  );
  for (const el of all(".guide details,.faq details,#opslist details")) {
    const answer = el.querySelector(".answer");
    let busy = false;
    listen(el.querySelector("summary"), "click", (event) => {
      if (!mayMove()) return;
      event.preventDefault();
      if (busy) return;
      const opening = !el.open;
      busy = true;
      const start = opening ? 0 : answer.offsetHeight;
      if (opening) el.open = true;
      const final = opening ? answer.scrollHeight : 0;
      gsap.fromTo(
        answer,
        { height: start, opacity: opening ? 0 : 1 },
        {
          height: final,
          opacity: opening ? 1 : 0,
          duration: opening ? 0.42 : 0.31,
          ease: "power2.inOut",
          onComplete: () => {
            if (!opening) el.open = false;
            answer.style.cssText = "";
            busy = false;
            ScrollTrigger.refresh();
          },
        },
      );
    });
  }
  const active = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          nav
            .querySelectorAll("a")
            .forEach((a) =>
              a.classList.toggle("active", a.hash === "#" + e.target.id),
            );
        }
      }),
    { rootMargin: "-20% 0px -55% 0px" },
  );
  all("main section[id]").forEach((e) => active.observe(e));
  document.fonts.ready.then(() => {
    if (!controller.signal.aborted) {
      ScrollTrigger.refresh();
      updateScene();
      updateSlider();
    }
  });
  updateSlider();
  startMotion();
  if (scrollY < 100 && (!location.hash || location.hash === "#home"))
    heroEntrance();
  firstRun = false;
  sync();
  return () => {
    controller.abort();
    headerTween.scrollTrigger?.kill();
    headerTween.kill();
    heroBar.remove();
    bar.inert = false;
    [bar, utility].forEach((el,i) => originalStyles[i] === null ? el.removeAttribute('style') : el.setAttribute('style', originalStyles[i]));
    active.disconnect();
    terminateMotion();
    cancelAnimationFrame(raf);
    gsap.killTweensOf(all("details .answer"));
    heroVideo.pause();
    movie.pause();
    document.body.classList.remove("paused");
  };
}
