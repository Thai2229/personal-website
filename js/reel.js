// Photo reel on the Home profile card.
//
// To add a picture: put the file in assets/reel/ and add one line below.
//   src      path to the image
//   alt      describes the photo (read out after each spin)
//   rarity   edge colour of its card: blue, purple, pink, red or gold
//   position CSS object-position of the full photo, e.g. "50% 30%" (keeps the face in frame)
//   card     optional: object-position of the small reel card (wide crop); defaults to position
//   first    true on the one photo the first spin always lands on
const PHOTOS = [
  { src: "assets/photo.webp", alt: "Portrait of Thai Van Le in a dark suit and navy tie against a grey-blue background", rarity: "gold", position: "54% 50%", card: "50% 30%", first: true },
  { src: "assets/offline/snowboarding.webp", alt: "Thai snowboarding in a blue jacket and goggles", rarity: "purple", position: "50% 27%" },
  { src: "assets/offline/surfing.webp", alt: "Surfer riding a green wave", rarity: "blue", position: "50% 50%" }
];

(function () {
  const RARITY = { blue: "#4b69ff", purple: "#8847ff", pink: "#d32ce6", red: "#eb4b4b", gold: "#ffd700" };
  const CARDS = 32;
  const SLOT = CARDS - 4;
  const EASE = "cubic-bezier(.08,.55,.1,1)";
  const img = document.querySelector(".profile .photo");
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  if (!img || PHOTOS.length < 2) {
    if (img && PHOTOS.length === 1) {
      img.src = PHOTOS[0].src;
      img.alt = PHOTOS[0].alt;
      img.style.objectPosition = PHOTOS[0].position;
    }
    return;
  }

  function make(tag, cls) {
    const n = document.createElement(tag);
    n.className = cls;
    return n;
  }

  function colour(p) {
    return RARITY[p.rarity] || RARITY.blue;
  }

  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  // only opacity is animated; the end value is committed first so no animation lingers
  function fade(node, to, ms) {
    node.animate([{ opacity: 1 - to }, { opacity: to }], { duration: ms, easing: "ease-out" });
    node.style.opacity = to;
  }

  function build(photos) {
    const reel = make("div", "reel");
    const stage = make("div", "reel-stage");
    const strip = make("div", "reel-strip");
    const mark = make("span", "reel-mark");
    const win = make("img", "reel-win");
    const glow = make("span", "reel-glow");
    const btn = make("button", "reel-btn");
    const status = make("div", "reel-status");
    const cards = [];
    let cur = photos.find(function (p) { return p.first; }) || photos[0];
    let ch = 0;
    let run = null;
    let landed = false;
    let anim = null;
    let t1 = 0;
    let t2 = 0;
    let t3 = 0;

    stage.setAttribute("aria-hidden", "true");
    mark.setAttribute("aria-hidden", "true");
    glow.setAttribute("aria-hidden", "true");
    win.setAttribute("aria-hidden", "true");
    win.alt = "";
    win.decoding = "async";
    btn.type = "button";
    btn.textContent = "Spin again";
    status.setAttribute("aria-live", "polite");
    for (let i = 0; i < CARDS; i++) {
      const c = new Image();
      c.alt = "";
      c.decoding = "async";
      c.draggable = false;
      const slot = make("div", "reel-card");
      slot.append(c);
      strip.append(slot);
      cards.push(c);
    }
    stage.append(strip, mark);
    img.replaceWith(reel);
    reel.append(img, stage, win, glow, btn, status);

    function measure() {
      const h = reel.getBoundingClientRect().height;
      if (h > 0) {
        ch = h / 3;
        reel.style.setProperty("--ch", ch + "px");
      }
    }

    // landing offset: the winner card centred on the marker
    function rest() {
      return "translate3d(0," + -(SLOT - 1) * ch + "px,0)";
    }

    function sequence(winner) {
      const seq = [];
      for (let i = 0; i < CARDS; i++) {
        const prev = seq[i - 1];
        let pool = photos.filter(function (p) { return p !== prev && (Math.abs(i - SLOT) > 1 || p !== winner); });
        if (pool.length === 0) {
          pool = photos.filter(function (p) { return p !== prev; });
        }
        if (i === 1) {
          seq.push(cur); // card under the marker at the start is the photo already shown
        } else if (i === SLOT) {
          seq.push(winner);
        } else {
          seq.push(pick(pool));
        }
      }
      return seq;
    }

    function show(w, instant) {
      win.src = w.src;
      win.alt = w.alt;
      win.style.objectPosition = w.position;
      img.setAttribute("aria-hidden", "true");
      function on() {
        win.removeAttribute("aria-hidden");
        status.textContent = "Landed on: " + w.alt;
        if (instant) {
          win.style.opacity = 1;
          stage.style.opacity = 0;
          return;
        }
        fade(win, 1, 450);
        fade(stage, 0, 450);
        reel.style.setProperty("--rc", colour(w));
        glow.animate([{ opacity: 0 }, { opacity: 1, offset: 0.25 }, { opacity: 0 }], { duration: 900, easing: "ease-out" });
      }
      if (instant) {
        on();
        return;
      }
      win.decode().then(on, on);
    }

    function end(instant) {
      if (!run) {
        return;
      }
      const w = run;
      run = null;
      clearTimeout(t1);
      clearTimeout(t2);
      if (anim) {
        anim.cancel();
        anim = null;
      }
      strip.style.willChange = "";
      measure();
      strip.style.transform = rest();
      landed = true;
      cur = w;
      show(w, instant);
      clearTimeout(t3);
      let settle = 900;
      if (instant) {
        settle = 0;
      }
      t3 = setTimeout(function () {
        btn.removeAttribute("aria-disabled");
      }, settle);
    }

    function go(winner, ms, wait) {
      run = winner;
      btn.setAttribute("aria-disabled", "true");
      win.setAttribute("aria-hidden", "true");
      img.setAttribute("aria-hidden", "true");
      measure();
      const seq = sequence(winner);
      cards.forEach(function (c, i) {
        const p = seq[i];
        c.src = p.src;
        c.style.objectPosition = p.card || p.position;
        c.style.setProperty("--rc", colour(p));
      });
      strip.style.transform = "translate3d(0,0,0)";
      fade(stage, 1, 200);
      // once the strip covers it, hide the plain headshot so it cannot ghost through the crossfade
      setTimeout(function () { img.style.visibility = "hidden"; }, 220);
      if (landed) {
        fade(win, 0, 250);
      }
      t1 = setTimeout(function () {
        strip.style.willChange = "transform";
        anim = strip.animate([{ transform: "translate3d(0,0,0)" }, { transform: rest() }], { duration: ms, easing: EASE, fill: "forwards" });
        anim.finished.then(function () { end(false); }, function () {});
      }, wait);
      // never stay stuck mid-way
      t2 = setTimeout(function () { end(true); }, wait + ms + 1500);
    }

    btn.addEventListener("click", function () {
      if (run || btn.getAttribute("aria-disabled") === "true") {
        return;
      }
      if (still.matches) {
        cur = photos[(photos.indexOf(cur) + 1) % photos.length];
        landed = true;
        show(cur, true);
        return;
      }
      go(pick(photos.filter(function (p) { return p !== cur; })), 4000, 250);
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        end(true);
      }
    });
    still.addEventListener("change", function () {
      if (still.matches) {
        end(true);
      }
    });
    let resize = 0;
    addEventListener("resize", function () {
      clearTimeout(resize);
      resize = setTimeout(function () {
        measure();
        if (!run && landed) {
          strip.style.transform = rest();
        }
      }, 150);
    });

    measure();
    if (!still.matches) {
      setTimeout(function () {
        // skip the automatic first spin if a click already started one
        if (!run && !landed && !still.matches && !document.hidden) {
          go(cur, 4500, 0);
        }
      }, 500);
    }
  }

  const ready = PHOTOS.map(function (p) {
    const i = new Image();
    i.src = p.src;
    return i.decode().then(function () { return p; }, function () { return null; });
  });
  Promise.all([Promise.resolve(document.fonts && document.fonts.ready), Promise.all(ready)]).then(function (r) {
    const ok = r[1].filter(Boolean);
    if (ok.length >= 2) {
      build(ok);
    }
  });
})();
