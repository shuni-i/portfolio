/* Prize bakery: selecting a silhouette reveals a character. */
(function () {
  const BASE = "images/projects/bakery/";
  const D = {"W": 864.0, "H": 4825.0, "bands": [{"src": "bakery-roof.png", "h": 666}, {"src": "band-0-floor.webp", "h": 534}, {"src": "band-1.webp", "h": 1200}, {"src": "band-2.webp", "h": 1200}, {"src": "band-3.webp", "h": 1200}, {"src": "band-4.webp", "h": 1200}, {"src": "band-5.webp", "h": 1200}, {"src": "band-6.webp", "h": 1200}, {"src": "band-7.webp", "h": 1200}, {"src": "band-8.webp", "h": 50}], "chars": [{"id": 0, "x": 335.0, "y": 427.0, "w": 420.0, "h": 240.5}, {"id": 1, "x": 335.0, "y": 427.0, "w": 420.0, "h": 240.5}, {"id": 2, "x": 335.0, "y": 427.0, "w": 420.0, "h": 240.5}, {"id": 3, "x": 277.5, "y": 704.0, "w": 168.0, "h": 181.5}, {"id": 4, "x": 458.0, "y": 796.5, "w": 140.0, "h": 183.0}, {"id": 5, "x": 626.5, "y": 816.0, "w": 161.5, "h": 176.5}, {"id": 6, "x": 334.5, "y": 1225.5, "w": 251.5, "h": 225.0}, {"id": 7, "x": 334.5, "y": 1225.5, "w": 251.5, "h": 225.0}, {"id": 8, "x": 587.5, "y": 1283.5, "w": 112.5, "h": 168.0}, {"id": 9, "x": 464.0, "y": 1580.5, "w": 126.5, "h": 202.5}, {"id": 10, "x": 285.0, "y": 1620.0, "w": 126.5, "h": 192.5}, {"id": 11, "x": 642.5, "y": 1632.5, "w": 136.0, "h": 177.5}, {"id": 12, "x": 302.0, "y": 1894.0, "w": 141.0, "h": 183.0}, {"id": 13, "x": 626.0, "y": 1966.5, "w": 130.5, "h": 208.5}, {"id": 14, "x": 466.5, "y": 1991.5, "w": 122.5, "h": 161.5}, {"id": 15, "x": 343.5, "y": 2282.5, "w": 376.5, "h": 253.5}, {"id": 16, "x": 343.5, "y": 2282.5, "w": 376.5, "h": 253.5}, {"id": 17, "x": 343.5, "y": 2282.5, "w": 376.5, "h": 253.5}, {"id": 18, "x": 300.5, "y": 2615.0, "w": 144.5, "h": 179.5}, {"id": 19, "x": 628.5, "y": 2690.0, "w": 141.0, "h": 202.5}, {"id": 20, "x": 455.0, "y": 2690.5, "w": 144.5, "h": 205.0}, {"id": 21, "x": 470.5, "y": 3024.5, "w": 115.5, "h": 188.5}, {"id": 22, "x": 283.5, "y": 3053.0, "w": 131.0, "h": 196.5}, {"id": 23, "x": 643.0, "y": 3089.5, "w": 122.5, "h": 158.5}, {"id": 24, "x": 473.5, "y": 3364.5, "w": 123.5, "h": 209.0}, {"id": 25, "x": 350.5, "y": 3406.5, "w": 123.5, "h": 208.0}, {"id": 26, "x": 575.5, "y": 3443.0, "w": 144.0, "h": 170.0}, {"id": 27, "x": 318.0, "y": 3681.5, "w": 126.5, "h": 188.0}, {"id": 28, "x": 625.5, "y": 3773.0, "w": 140.5, "h": 200.5}, {"id": 29, "x": 463.5, "y": 3782.0, "w": 124.0, "h": 182.5}, {"id": 30, "x": 438.0, "y": 4100.5, "w": 127.5, "h": 212.5}, {"id": 31, "x": 653.0, "y": 4126.5, "w": 124.0, "h": 209.5}, {"id": 32, "x": 280.0, "y": 4128.0, "w": 134.5, "h": 197.0}, {"id": 33, "x": 348.5, "y": 4459.0, "w": 369.5, "h": 230.0}, {"id": 34, "x": 348.5, "y": 4459.0, "w": 369.5, "h": 230.0}, {"id": 35, "x": 348.5, "y": 4459.0, "w": 369.5, "h": 230.0}]};

  function mountBakery(root) {
    const total = D.chars.length;
    root.innerHTML =
      '<div class="bk-bar"><span class="bk-count" aria-live="polite"></span>' +
      '<span class="bk-btns"><button type="button" data-a="all">reveal all</button>' +
      '<button type="button" data-a="reset">reset</button></span></div>' +
      '<div class="bk-panel"><div class="bk-stage"></div></div>';
    const stage = root.querySelector(".bk-stage");
    const count = root.querySelector(".bk-count");
    stage.style.aspectRatio = D.W + " / " + D.H;

    D.bands.forEach((b, i) => {
      const im = new Image();
      im.className = "bk-band"; im.alt = i === 0 ? "multi-story bakery" : "";
      im.width = 1728; im.height = b.h; im.src = BASE + b.src;
      if (i > 1) im.loading = "lazy";
      stage.appendChild(im);
    });

    const els = [], alpha = [], open = [];
    D.chars.forEach((c, i) => {
      const im = new Image();
      im.className = "bk-sil"; im.src = BASE + "sil-" + String(c.id).padStart(2, "0") + ".webp";
      im.alt = "hidden character " + (i + 1); im.loading = "lazy";
      im.tabIndex = 0; im.setAttribute("role", "button");
      im.style.cssText = "left:" + (c.x / D.W * 100) + "%;top:" + (c.y / D.H * 100) + "%;width:" + (c.w / D.W * 100) + "%;height:" + (c.h / D.H * 100) + "%";
      im.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); reveal(i); } });
      im.addEventListener("load", () => {
        try { /* Alpha map for accurate silhouette hit testing. */
          const cw = Math.max(1, Math.round(c.w)), ch = Math.max(1, Math.round(c.h));
          const cv = document.createElement("canvas"); cv.width = cw; cv.height = ch;
          const cx = cv.getContext("2d", { willReadFrequently: true });
          cx.drawImage(im, 0, 0, cw, ch);
          const px = cx.getImageData(0, 0, cw, ch).data, a = new Uint8Array(cw * ch);
          for (let k = 0; k < a.length; k++) a[k] = px[k * 4 + 3];
          alpha[i] = { a, cw, ch };
        } catch (e) { alpha[i] = null; } /* Use the image bounds if the page is opened from a file. */
      });
      els.push(im); open.push(false); stage.appendChild(im);
    });

    function update() { count.textContent = "revealed " + open.filter(Boolean).length + " of " + total; }
    function reveal(i, on) {
      open[i] = on !== false;
      els[i].classList.toggle("gone", open[i]);
      els[i].tabIndex = open[i] ? -1 : 0;
      els[i].setAttribute("aria-hidden", open[i] ? "true" : "false");
      update();
    }
    function hit(e) {
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width * D.W, y = (e.clientY - r.top) / r.height * D.H;
      for (let i = total - 1; i >= 0; i--) {
        if (open[i]) continue;
        const c = D.chars[i];
        if (x < c.x || x > c.x + c.w || y < c.y || y > c.y + c.h) continue;
        const m = alpha[i];
        if (!m) return i;
        const px = Math.min(m.cw - 1, Math.floor(x - c.x)), py = Math.min(m.ch - 1, Math.floor(y - c.y));
        if (m.a[py * m.cw + px] > 40) return i;
      }
      return -1;
    }
    stage.addEventListener("click", e => { const i = hit(e); if (i >= 0) reveal(i); });
    let raf = 0;
    stage.addEventListener("pointermove", e => {
      if (raf) return;
      raf = requestAnimationFrame(() => { raf = 0; stage.classList.toggle("hot", hit(e) >= 0); });
    });
    root.querySelector(".bk-btns").addEventListener("click", e => {
      const a = e.target.dataset.a; if (!a) return;
      els.forEach((_, i) => reveal(i, a === "all"));
    });
    update();
  }
  const skinOptions = [
    { id: "bakery", label: "Пекарня", logo: { file: "pekarnya-logo.svg", width: 340, height: 178, alt: "Пекарня призов" } },
    { id: "winter", label: "Зима", logo: { file: "elochka-logo.svg", width: 370, height: 194, alt: "Ёлочка призов" } },
    { id: "sport", label: "Спортик", logo: { file: "sportik-logo.svg", width: 744, height: 169, alt: "Спортикиада с заврами" } }
  ];

  function houseImage(file, className) {
    const image = new Image();
    image.src = BASE + "skins/" + file;
    image.className = className;
    image.alt = "";
    image.draggable = false;
    image.loading = "lazy";
    return image;
  }

  function place(element, box, width, height) {
    const [x, y, w, h] = box;
    Object.assign(element.style, {
      left: (100 * x / width) + "%",
      top: (100 * y / height) + "%",
      width: (100 * w / width) + "%",
      height: (100 * h / height) + "%"
    });
  }

  function mountHouse(root, house) {
    root.innerHTML = '<div class="bk-bar"><span class="bk-count" aria-live="polite"></span>' +
      '<span class="bk-btns"><button type="button" data-a="all">reveal all</button>' +
      '<button type="button" data-a="reset">reset</button></span></div>' +
      '<div class="bk-house"></div>';
    const stage = root.querySelector(".bk-house");
    const count = root.querySelector(".bk-count");
    const actors = [];
    const floors = new Map();
    function addBand(parent, band) {
      const image = houseImage(band.file, "bk-house-band");
      image.width = house.width;
      image.height = band.height;
      parent.append(image);
    }

    addBand(stage, house.roof);
    for (const [index, floor] of house.floors.entries()) {
      const level = document.createElement("section");
      level.className = "bk-house-floor";
      level.setAttribute("aria-label", "room " + (index + 1));
      const entries = [];
      floors.set(level, entries);
      addBand(level, floor);
      for (const actor of floor.actors) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "bk-house-character";
        button.setAttribute("aria-label", "hidden character " + (actors.length + 1));
        button.setAttribute("aria-pressed", "false");
        place(button, actor.closedBox, house.width, floor.height);
        button.style.zIndex = actor.closedOrder;
        const image = houseImage(actor.closed, "bk-house-sprite");
        button.append(image);
        level.append(button);
        const entry = { actor, button, image, height: floor.height, opened: false };
        actors.push(entry);
        entries.push(entry);
        image.addEventListener("load", () => {
          if (entry.opened || entry.mask || !image.currentSrc.endsWith("/" + actor.closed)) return;
          try {
            const canvas = document.createElement("canvas");
            canvas.width = image.naturalWidth;
            canvas.height = image.naturalHeight;
            const ctx = canvas.getContext("2d", { willReadFrequently: true });
            ctx.drawImage(image, 0, 0);
            entry.mask = ctx.getImageData(0, 0, canvas.width, canvas.height);
          } catch {
            // Image bounds still work when the portfolio is opened as local files.
          }
        });
        button.addEventListener("click", () => reveal(entry));
      }
      stage.append(level);
    }
    addBand(stage, house.base);

    function updateActor(entry, opened) {
      if (entry.opened === opened) return;
      entry.opened = opened;
      const { actor, button, height } = entry;
      button.setAttribute("aria-pressed", String(opened));
      button.tabIndex = opened ? -1 : 0;
      button.style.zIndex = opened ? actor.openOrder : actor.closedOrder;
      place(button, opened ? actor.box : actor.closedBox, house.width, height);
      entry.image.src = BASE + "skins/" + (opened ? actor.open : actor.closed);
    }

    function updateCount() {
      count.textContent = "revealed " + actors.filter(actor => actor.opened).length + " of " + actors.length;
    }

    function reveal(entry) {
      updateActor(entry, true);
      updateCount();
    }

    function hit(event) {
      const floor = event.target.closest(".bk-house-floor");
      const entries = floors.get(floor);
      if (!entries?.length) return;
      const bounds = floor.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width * house.width;
      const y = (event.clientY - bounds.top) / bounds.height * entries[0].height;
      for (let index = entries.length - 1; index >= 0; index--) {
        const entry = entries[index];
        if (entry.opened) continue;
        const [left, top, width, height] = entry.actor.closedBox;
        if (x < left || x >= left + width || y < top || y >= top + height) continue;
        const mask = entry.mask;
        if (!mask) return entry;
        const col = Math.floor((x - left) / width * mask.width);
        const row = Math.floor((y - top) / height * mask.height);
        if (mask.data[(row * mask.width + col) * 4 + 3] > 40) return entry;
      }
    }

    stage.addEventListener("click", event => {
      if (!event.detail) return;
      const entry = hit(event);
      if (entry) reveal(entry);
    });
    stage.addEventListener("pointermove", event => stage.classList.toggle("hot", Boolean(hit(event))));
    stage.addEventListener("pointerleave", () => stage.classList.remove("hot"));
    root.querySelector(".bk-btns").addEventListener("click", event => {
      const action = event.target.closest("button[data-a]")?.dataset.a;
      if (!action) return;
      actors.forEach(actor => updateActor(actor, action === "all"));
      updateCount();
    });
    updateCount();
  }

  function initBakery(root) {
    const houses = window.zveromaniaHouses;
    if (!houses?.winter || !houses?.sport) {
      mountBakery(root);
      return;
    }

    const switcher = document.createElement("section");
    switcher.className = "bk-skin-switcher";
    switcher.lang = "ru";
    switcher.innerHTML = '<h2 id="bk-skin-heading">Было спроектировано 3 вида скинов</h2>' +
      '<div class="bk-skin-options" role="group" aria-labelledby="bk-skin-heading">' +
      skinOptions.map(skin => '<button type="button" data-skin="' + skin.id +
        '" aria-pressed="false">' + skin.label + '</button>').join("") + '</div>';
    root.append(switcher);

    const views = new Map();
    function selectSkin(id) {
      document.body.dataset.zveromaniaSkin = id;
      for (const button of switcher.querySelectorAll("[data-skin]")) {
        button.setAttribute("aria-pressed", String(button.dataset.skin === id));
      }
      if (!views.has(id)) {
        const view = document.createElement("div");
        view.className = "bk-skin-view";
        root.append(view);
        views.set(id, view);
        if (id === "bakery") mountBakery(view);
        else mountHouse(view, houses[id]);
        const { logo } = skinOptions.find(skin => skin.id === id);
        const banner = houseImage(logo.file, "bk-skin-logo");
        banner.width = logo.width;
        banner.height = logo.height;
        banner.style.setProperty("--logo-ratio", logo.width / logo.height);
        banner.alt = logo.alt;
        banner.loading = "eager";
        view.prepend(banner);
      }
      for (const [name, view] of views) view.hidden = name !== id;
    }

    switcher.addEventListener("click", event => {
      const button = event.target.closest("button[data-skin]");
      if (button) selectSkin(button.dataset.skin);
    });
    selectSkin("bakery");
  }

  window.initBakery = initBakery;
})();
