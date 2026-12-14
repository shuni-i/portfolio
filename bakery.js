/* Prize bakery: selecting a silhouette reveals a character. */
(function () {
  const BASE = "images/projects/bakery/";
  const D = {"W": 864.0, "H": 4825.0, "bands": [{"src": "bakery-roof.png", "h": 666}, {"src": "band-0-floor.webp", "h": 534}, {"src": "band-1.webp", "h": 1200}, {"src": "band-2.webp", "h": 1200}, {"src": "band-3.webp", "h": 1200}, {"src": "band-4.webp", "h": 1200}, {"src": "band-5.webp", "h": 1200}, {"src": "band-6.webp", "h": 1200}, {"src": "band-7.webp", "h": 1200}, {"src": "band-8.webp", "h": 50}], "chars": [{"id": 0, "x": 335.0, "y": 427.0, "w": 420.0, "h": 240.5}, {"id": 1, "x": 335.0, "y": 427.0, "w": 420.0, "h": 240.5}, {"id": 2, "x": 335.0, "y": 427.0, "w": 420.0, "h": 240.5}, {"id": 3, "x": 277.5, "y": 704.0, "w": 168.0, "h": 181.5}, {"id": 4, "x": 458.0, "y": 796.5, "w": 140.0, "h": 183.0}, {"id": 5, "x": 626.5, "y": 816.0, "w": 161.5, "h": 176.5}, {"id": 6, "x": 334.5, "y": 1225.5, "w": 251.5, "h": 225.0}, {"id": 7, "x": 334.5, "y": 1225.5, "w": 251.5, "h": 225.0}, {"id": 8, "x": 587.5, "y": 1283.5, "w": 112.5, "h": 168.0}, {"id": 9, "x": 464.0, "y": 1580.5, "w": 126.5, "h": 202.5}, {"id": 10, "x": 285.0, "y": 1620.0, "w": 126.5, "h": 192.5}, {"id": 11, "x": 642.5, "y": 1632.5, "w": 136.0, "h": 177.5}, {"id": 12, "x": 302.0, "y": 1894.0, "w": 141.0, "h": 183.0}, {"id": 13, "x": 626.0, "y": 1966.5, "w": 130.5, "h": 208.5}, {"id": 14, "x": 466.5, "y": 1991.5, "w": 122.5, "h": 161.5}, {"id": 15, "x": 343.5, "y": 2282.5, "w": 376.5, "h": 253.5}, {"id": 16, "x": 343.5, "y": 2282.5, "w": 376.5, "h": 253.5}, {"id": 17, "x": 343.5, "y": 2282.5, "w": 376.5, "h": 253.5}, {"id": 18, "x": 300.5, "y": 2615.0, "w": 144.5, "h": 179.5}, {"id": 19, "x": 628.5, "y": 2690.0, "w": 141.0, "h": 202.5}, {"id": 20, "x": 455.0, "y": 2690.5, "w": 144.5, "h": 205.0}, {"id": 21, "x": 470.5, "y": 3024.5, "w": 115.5, "h": 188.5}, {"id": 22, "x": 283.5, "y": 3053.0, "w": 131.0, "h": 196.5}, {"id": 23, "x": 643.0, "y": 3089.5, "w": 122.5, "h": 158.5}, {"id": 24, "x": 473.5, "y": 3364.5, "w": 123.5, "h": 209.0}, {"id": 25, "x": 350.5, "y": 3406.5, "w": 123.5, "h": 208.0}, {"id": 26, "x": 575.5, "y": 3443.0, "w": 144.0, "h": 170.0}, {"id": 27, "x": 318.0, "y": 3681.5, "w": 126.5, "h": 188.0}, {"id": 28, "x": 625.5, "y": 3773.0, "w": 140.5, "h": 200.5}, {"id": 29, "x": 463.5, "y": 3782.0, "w": 124.0, "h": 182.5}, {"id": 30, "x": 438.0, "y": 4100.5, "w": 127.5, "h": 212.5}, {"id": 31, "x": 653.0, "y": 4126.5, "w": 124.0, "h": 209.5}, {"id": 32, "x": 280.0, "y": 4128.0, "w": 134.5, "h": 197.0}, {"id": 33, "x": 348.5, "y": 4459.0, "w": 369.5, "h": 230.0}, {"id": 34, "x": 348.5, "y": 4459.0, "w": 369.5, "h": 230.0}, {"id": 35, "x": 348.5, "y": 4459.0, "w": 369.5, "h": 230.0}]};

  const WAFFLES = BASE + "waffles/";
  const ROOF_END = 333;
  const WAFFLES_START = 1124;
  const WAFFLES_END = 1483;

  function mountWaffles(root, onChange) {
    root.insertAdjacentHTML("beforeend", `<section class="bakery-floor" aria-label="Этаж «Венские вафли»">
        <img class="bakery-cream" src="${WAFFLES}cream.svg" width="860" height="83" alt="">
        <div class="bakery-floor-layout">
          <div class="bakery-prize">
            <img class="bakery-gift" src="${BASE}prizes/bakery.webp" alt="">
            <div class="bakery-prize-info">
              <h2>Приз за этаж</h2>
              <p class="bakery-progress" role="status"></p>
              <div class="bakery-locks" aria-hidden="true"><span></span><span></span><span></span></div>
            </div>
          </div>
          <div class="bakery-room">
            <img class="bakery-interior" src="${WAFFLES}room.svg" width="510" height="320" alt="Кондитерская с венскими вафлями">
          </div>
          <img class="bakery-house-beam" src="${WAFFLES}floor-beam.svg" alt="">
        </div>
      </section>`);
    const floor = {
      room: { width: 510, height: 320 },
      characters: [
        { id: "waffle-1", closed: [63.917, 138.9, 129.6, 171.6], open: [60, 119.5, 142.5, 179] },
        { id: "waffle-2", closed: [188.1, 91.35, 121.2, 170.4], open: [202.5, 75, 121.5, 177.5] },
        { id: "waffle-3", closed: [316.6, 149.44, 106.8, 160.8], open: [312.5, 129, 129.5, 171] }
      ]
    };

    const stage = root.querySelector(".bakery-room");
    const panel = root.querySelector(".bakery-prize");
    const status = root.querySelector(".bakery-progress");
    const locks = root.querySelectorAll(".bakery-locks span");
    const opened = new Set();

    function renderProgress() {
      const total = floor.characters.length;
      const complete = opened.size === total;
      panel.classList.toggle("is-complete", complete);
      status.textContent = complete ? `${total} из ${total} · этаж собран!` : `${opened.size} из ${total} открыто`;
      locks.forEach((lock, index) => lock.classList.toggle("is-unlocked", index < opened.size));
    }

    const controls = floor.characters.map(({ id, closed, open }, index) => {
      const character = document.createElement("button");
      character.type = "button";
      character.className = "bakery-character";
      character.setAttribute("aria-label", `Персонаж ${index + 1}`);
      character.setAttribute("aria-pressed", "false");
      // The click area follows the silhouette. The revealed art can extend beyond it.
      place(character, closed, floor.room.width, floor.room.height);

      for (const state of ["closed", "open"]) {
        const art = document.createElement("img");
        art.className = `bakery-character-${state}`;
        art.src = `${WAFFLES}${id}-${state}.${state === "closed" ? "svg" : "webp"}`;
        const [x, y, width, height] = state === "closed" ? closed : open;
        place(art, [x - closed[0], y - closed[1], width, height], closed[2], closed[3]);
        art.alt = "";
        art.draggable = false;
        character.append(art);
      }

      character.addEventListener("click", () => {
        if (opened.has(id)) return;
        show(character, id, true);
        onChange();
        renderProgress();
      });
      stage.append(character);
      return { character, id };
    });

    function show(character, id, visible) {
      if (visible) opened.add(id);
      else opened.delete(id);
      character.setAttribute("aria-pressed", String(visible));
      if (visible) character.setAttribute("aria-disabled", "true");
      else character.removeAttribute("aria-disabled");
    }

    renderProgress();
    return {
      get count() { return opened.size; },
      setAll(visible) {
        for (const { character, id } of controls) show(character, id, visible);
        renderProgress();
      }
    };
  }

  function mountBakery(root) {
    root.innerHTML =
      '<div class="bk-bar"><span class="bk-count" aria-live="polite"></span>' +
      '<span class="bk-btns"><button type="button" data-a="all">reveal all</button>' +
      '<button type="button" data-a="reset">reset</button></span></div>' +
      '<div class="bk-stage bakery-house" lang="ru"></div>';
    const house = root.querySelector(".bk-stage");
    const count = root.querySelector(".bk-count");
    house.insertAdjacentHTML("afterbegin", `<header class="bakery-house-head">
        <img src="${WAFFLES}house-head.svg" width="865" height="325" alt="">
        <div class="bakery-house-sign">
          <img class="bakery-plaque" src="${WAFFLES}house-plaque.svg" width="553" height="126" alt="Твои персонажи">
          <p class="bakery-sign-instruction">Открывай персонажей на этажах, чтобы выиграть призы</p>
        </div>
      </header>`);

    const entries = [];
    mountStrip(ROOF_END, WAFFLES_START);
    const waffles = mountWaffles(house, updateCount);
    mountStrip(WAFFLES_END, D.H);

    function mountStrip(start, end) {
      const strip = document.createElement("div");
      strip.className = "bk-bakery-strip";
      strip.style.aspectRatio = D.W + " / " + (end - start);
      const art = document.createElement("div");
      art.className = "bk-bakery-strip-art";
      art.style.height = (100 * D.H / (end - start)) + "%";
      art.style.top = (-100 * start / (end - start)) + "%";
      strip.append(art);
      house.append(strip);

      let bandTop = 0;
      for (const band of D.bands) {
        const bandHeight = band.h / 2;
        if (bandTop < end && bandTop + bandHeight > start) {
          const image = new Image(1728, band.h);
          image.alt = "";
          image.className = "bk-band";
          image.src = BASE + band.src;
          if (bandTop >= WAFFLES_START) image.loading = "lazy";
          image.style.top = (100 * bandTop / D.H) + "%";
          art.append(image);
        }
        bandTop += bandHeight;
      }

      const prizeCenters = [634, 1612, 1972, 2332, 2692, 3052, 3412, 3772, 4132, 4492];
      for (const y of prizeCenters) {
        if (y < start || y >= end) continue;
        addPrize(art, "bakery", [177, y], [D.W, D.H], y < WAFFLES_START ? "#e586dc" : "#bd7cd2");
      }

      const actors = D.chars.filter(actor => actor.y >= start && actor.y < end);
      const stripEntries = actors.map(actor => {
        const image = new Image();
        image.className = "bk-sil";
        image.alt = "Скрытый персонаж " + (actor.id + 1);
        image.src = BASE + "sil-" + String(actor.id).padStart(2, "0") + ".webp";
        image.tabIndex = 0;
        image.setAttribute("role", "button");
        place(image, [actor.x, actor.y, actor.w, actor.h], D.W, D.H);
        const entry = { actor, image, open: false };
        image.addEventListener("load", () => {
          entry.mask = imageMask(image);
        }, { once: true });
        image.addEventListener("keydown", event => {
          if (event.key !== "Enter" && event.key !== " ") return;
          event.preventDefault();
          reveal(entry, true);
          updateCount();
        });
        art.append(image);
        entries.push(entry);
        return entry;
      });

      function hit(event) {
        const bounds = art.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width * D.W;
        const y = (event.clientY - bounds.top) / bounds.height * D.H;
        for (let i = stripEntries.length - 1; i >= 0; i--) {
          const entry = stripEntries[i];
          if (entry.open) continue;
          const { actor, mask } = entry;
          const u = (x - actor.x) / actor.w, v = (y - actor.y) / actor.h;
          if (u < 0 || u >= 1 || v < 0 || v >= 1) continue;
          if (!mask || mask.data[4 * (Math.floor(v * mask.height) * mask.width + Math.floor(u * mask.width)) + 3] > 40) return entry;
        }
      }

      strip.addEventListener("click", event => {
        const entry = hit(event);
        if (!entry) return;
        reveal(entry, true);
        updateCount();
      });
      strip.addEventListener("pointermove", event => strip.classList.toggle("hot", Boolean(hit(event))));
      strip.addEventListener("pointerleave", () => strip.classList.remove("hot"));
    }

    function updateCount() {
      const opened = entries.filter(entry => entry.open).length + waffles.count;
      count.textContent = "revealed " + opened + " of " + D.chars.length;
    }

    function reveal(entry, open) {
      entry.open = open;
      entry.image.classList.toggle("gone", open);
      entry.image.tabIndex = open ? -1 : 0;
      entry.image.setAttribute("aria-hidden", String(open));
    }

    root.querySelector(".bk-btns").addEventListener("click", event => {
      const action = event.target.closest("button[data-a]")?.dataset.a;
      if (!action) return;
      const open = action === "all";
      entries.forEach(entry => reveal(entry, open));
      waffles.setAll(open);
      updateCount();
    });
    updateCount();
  }

  function imageMask(image) {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(image, 0, 0);
      return ctx.getImageData(0, 0, canvas.width, canvas.height);
    } catch {
      // Fall back to image bounds if canvas access is restricted on local files.
      return null;
    }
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

  function addPrize(parent, skin, [x, y], [width, height], color) {
    const prize = document.createElement("div");
    prize.className = "bk-house-prize";
    place(prize, [x - 77, y - 72, 154, 148], width, height);
    prize.style.setProperty("--prize-panel", color);
    const image = new Image();
    image.alt = "";
    image.loading = "lazy";
    image.addEventListener("load", () => prize.classList.add("has-prize"), { once: true });
    image.src = BASE + "prizes/" + skin + ".webp";
    prize.append(image);
    parent.append(prize);
  }

  function mountHouse(root, house, skin) {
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

    const centers = skin === "winter"
      ? [[190, 323], [188, 126], [188, 125], [188, 125], [188, 138], [188, 125], [188, 125], [188, 125], [188, 126], [188, 126], [188, 131]]
      : [[184, 296], [184, 123], [184, 123], [184, 122], [184, 122], [184, 123], [185, 123], [185, 123], [184, 123], [184, 123], [184, 123]];
    addBand(stage, house.roof);
    for (const [index, floor] of house.floors.entries()) {
      const level = document.createElement("section");
      level.className = "bk-house-floor";
      level.setAttribute("aria-label", "room " + (index + 1));
      const entries = [];
      floors.set(level, entries);
      addBand(level, floor);
      const center = centers[index];
      if (center) {
        const color = index === 0 ? "#e586dc" : (skin === "winter" ? "#369d99" : "#59b9e4");
        addPrize(level, skin, center, [house.width, floor.height], color);
      }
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
          entry.mask = imageMask(image);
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
        else mountHouse(view, houses[id], id);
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
