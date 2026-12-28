/* Zveromania: three houses built from the original floor components. */
(function () {
  const tr = siteLocale.text;
  const BASE = "images/projects/bakery/";
  const skins = {
    bakery: { label: tr("Пекарня", "Bakery"), logo: "pekarnya-logo.svg", logoWidth: 340, logoHeight: 178, logoAlt: tr("Пекарня призов", "Prize Bakery") },
    winter: { label: tr("Зима", "Winter"), logo: "elochka-logo.svg", logoWidth: 370, logoHeight: 194, logoAlt: tr("Ёлочка призов", "Prize Tree") },
    sport: { label: tr("Спортик", "Sports"), logo: "sportik-logo.svg", logoWidth: 744, logoHeight: 169, logoAlt: tr("Спортикиада с заврами", "Zavr Sports Games") }
  };

  function assetUrl(path) {
    const skin = path.split("/")[1];
    return window.zveromaniaComponentArt?.[skin]?.[path] ?? BASE + path;
  }

  const componentLoads = new Map();
  function loadComponents(id) {
    if (window.zveromaniaComponentArt?.[id]) return Promise.resolve();
    if (!componentLoads.has(id)) {
      const script = document.createElement("script");
      script.src = BASE + "components/" + id + ".js";
      const request = new Promise((resolve, reject) => {
        script.onload = () => {
          if (window.zveromaniaComponentArt?.[id]) resolve();
          else reject(new Error("Invalid component pack"));
        };
        script.onerror = reject;
      }).catch(error => {
        componentLoads.delete(id);
        script.remove();
        throw error;
      });
      componentLoads.set(id, request);
      document.head.append(script);
    }
    return componentLoads.get(id);
  }

  function art(path, className, loading = "lazy") {
    const image = new Image();
    image.className = className;
    image.alt = "";
    image.loading = loading;
    image.draggable = false;
    image.src = assetUrl(path);
    return image;
  }

  function place(element, [x, y, width, height], roomHeight) {
    Object.assign(element.style, {
      left: (x / 510 * 100) + "%",
      top: (y / roomHeight * 100) + "%",
      width: (width / 510 * 100) + "%",
      height: (height / roomHeight * 100) + "%"
    });
  }

  function maskFor(image) {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = Math.min(image.naturalWidth, 220);
      canvas.height = Math.min(image.naturalHeight, 220);
      const context = canvas.getContext("2d", { willReadFrequently: true });
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      return context.getImageData(0, 0, canvas.width, canvas.height);
    } catch {
      return null;
    }
  }

  function appendFloor(house, skin, floor, index, updateTotal) {
    const path = "components/" + skin + "/" + index + "/";
    const section = document.createElement("section");
    section.className = index === 0 ? "zv-floor zv-diamond" : "zv-floor";
    section.setAttribute("aria-label", floor.title);

    const layout = document.createElement("div");
    layout.className = "zv-floor-layout";
    layout.style.setProperty("--room-ratio", "510 / " + floor.height);
    layout.style.setProperty("--prize-panel", 'url("' + assetUrl(path + 'panel.svg') + '")');
    layout.innerHTML = '<aside class="zv-prize">' +
      '<div class="zv-prize-info"><h2>' + tr("Приз за этаж", "Floor Prize") + '</h2><p class="zv-progress" role="status"></p>' +
      '<div class="zv-locks" aria-hidden="true"></div></div></aside>' +
      '<div class="zv-room"></div>';
    const prize = layout.querySelector(".zv-prize");
    const progress = layout.querySelector(".zv-progress");
    const locks = layout.querySelector(".zv-locks");
    const room = layout.querySelector(".zv-room");

    const prizeImage = art("prizes/" + skin + ".webp", "zv-gift");
    prize.prepend(prizeImage);
    if (index === 0) {
      const heading = prize.querySelector("h2");
      heading.textContent = tr("Суперприз сезона", "Season Grand Prize");
      prize.prepend(heading);
      prize.append(art(path + "prize-decor.svg", "zv-diamond-prize-decor", "eager"));
    }
    const backdrop = art(path + "room.svg", "zv-room-art", index === 0 ? "eager" : "lazy");
    room.append(backdrop);

    const entries = floor.actors.map((actor, offset) => {
      const control = document.createElement("button");
      control.type = "button";
      control.className = "zv-character";
      control.setAttribute("aria-label", tr("Персонаж ", "Character ") + (offset + 1));
      control.setAttribute("aria-pressed", "false");
      control.style.zIndex = actor.closedOrder + 10;
      place(control, actor.closedBox, floor.height);
      const closed = art(actor.closed, "zv-silhouette");
      const opened = art(actor.open, "zv-open-character");
      opened.hidden = true;
      opened.style.zIndex = actor.openOrder + 1;
      place(opened, actor.openBox, floor.height);
      control.append(closed);
      room.append(opened, control);
      const lock = document.createElement("span");
      locks.append(lock);

      const entry = { actor, control, opened, lock, open: false, mask: null };
      const loadMask = () => { entry.mask = maskFor(closed); };
      if (closed.complete && closed.naturalWidth) loadMask();
      else closed.addEventListener("load", loadMask, { once: true });
      control.addEventListener("click", event => {
        if (!event.detail) reveal(entry);
      });
      return entry;
    });

    function updateFloor() {
      const count = entries.filter(entry => entry.open).length;
      progress.textContent = tr(`${count} из ${entries.length} открыто`, `${count} of ${entries.length} unlocked`);
      prize.classList.toggle("zv-prize-complete", count === entries.length);
      return count;
    }

    function setOpen(entry, open) {
      if (entry.open === open) return;
      entry.open = open;
      entry.control.setAttribute("aria-pressed", String(open));
      entry.control.tabIndex = open ? -1 : 0;
      entry.opened.hidden = !open;
      entry.lock.classList.toggle("zv-unlocked", open);
    }

    function reveal(entry) {
      if (!entry || entry.open) return;
      setOpen(entry, true);
      updateFloor();
      updateTotal();
    }

    const hitOrder = entries.slice().sort((a, b) => b.actor.closedOrder - a.actor.closedOrder);
    function hit(event) {
      const bounds = room.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width * 510;
      const y = (event.clientY - bounds.top) / bounds.height * floor.height;
      for (const entry of hitOrder) {
        if (entry.open) continue;
        const [left, top, width, height] = entry.actor.closedBox;
        const u = (x - left) / width;
        const v = (y - top) / height;
        if (u < 0 || u >= 1 || v < 0 || v >= 1) continue;
        const mask = entry.mask;
        if (!mask || mask.data[4 * (Math.floor(v * mask.height) * mask.width + Math.floor(u * mask.width)) + 3] > 40) return entry;
      }
    }

    room.addEventListener("click", event => {
      if (event.detail) reveal(hit(event));
    });
    room.addEventListener("pointermove", event => room.classList.toggle("zv-hot", Boolean(hit(event))));
    room.addEventListener("pointerleave", () => room.classList.remove("zv-hot"));

    if (index === 0) room.append(art(path + "room-decor.svg", "zv-diamond-room-decor", "eager"));
    layout.append(
      art(path + "left.svg", "zv-wall zv-wall-left"),
      art(path + "right.svg", "zv-wall zv-wall-right"),
      art(path + "beam.svg", "zv-beam")
    );
    if (skin === "sport" && index === 0) {
      const divider = document.createElement("div");
      divider.className = "zv-divider zv-sport-diamond-divider";
      divider.setAttribute("aria-hidden", "true");
      section.append(divider);
    } else {
      section.append(art(path + "divider.svg", "zv-divider"));
    }
    section.append(layout);
    house.append(section);
    updateFloor();

    return {
      get count() { return entries.filter(entry => entry.open).length; },
      setAll(open) {
        entries.forEach(entry => setOpen(entry, open));
        updateFloor();
      }
    };
  }

  function mountHouse(view, id, floors) {
    const skin = skins[id];
    const path = "components/" + id + "/";
    const logo = art("skins/" + skin.logo, "bk-skin-logo", "eager");
    logo.width = skin.logoWidth;
    logo.height = skin.logoHeight;
    logo.alt = skin.logoAlt;
    logo.style.setProperty("--logo-ratio", skin.logoWidth / skin.logoHeight);
    view.append(logo);
    view.insertAdjacentHTML("beforeend", '<div class="bk-bar"><span class="bk-count" role="status"></span>' +
      '<div class="bk-btns"><button type="button" data-action="show">' + tr("Открыть всех", "Unlock All") + '</button>' +
      '<button type="button" data-action="reset">' + tr("Сбросить", "Reset") + '</button></div></div>');

    const house = document.createElement("div");
    house.className = "bk-stage zv-house";
    const head = document.createElement("header");
    head.className = "zv-house-head";
    head.append(art(path + "roof.svg", "zv-roof", "eager"), art(path + "sign.svg", "zv-sign", "eager"));
    if (id === "bakery") {
      const plaque = art(path + "plaque.svg", "zv-plaque", "eager");
      plaque.alt = tr("Твои персонажи", "Your Characters");
      const text = document.createElement("p");
      text.textContent = tr("Открывай персонажей на этажах, чтобы выиграть призы", "Unlock characters on each floor to win prizes");
      text.className = "zv-roof-instruction";
      head.append(plaque, text);
    }
    house.append(head);
    view.append(house);

    const status = view.querySelector(".bk-count");
    const total = floors.reduce((sum, floor) => sum + floor.actors.length, 0);
    const controls = floors.map((floor, index) => appendFloor(house, id, floor, index, updateTotal));
    house.append(art(path + "base.svg", "zv-base"));
    function updateTotal() {
      const count = controls.reduce((sum, floor) => sum + floor.count, 0);
      status.textContent = tr(`Открыто ${count} из ${total}`, `Unlocked ${count} of ${total}`);
    }

    view.querySelector(".bk-btns").addEventListener("click", event => {
      const action = event.target.closest("[data-action]")?.dataset.action;
      if (!action) return;
      controls.forEach(floor => floor.setAll(action === "show"));
      updateTotal();
    });
    updateTotal();
  }

  window.initBakery = function (root) {
    const houses = window.zveromaniaHouses;
    const switcher = document.createElement("section");
    switcher.className = "bk-skin-switcher";
    switcher.innerHTML = '<h2 id="bk-skin-heading">' + tr("Было спроектировано 3 вида скинов", "Three House Themes") + '</h2>' +
      '<div class="bk-skin-options" role="group" aria-labelledby="bk-skin-heading"></div>';

    const views = new Map();
    const buttons = {};
    const options = switcher.querySelector(".bk-skin-options");
    for (const [id, skin] of Object.entries(skins)) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = skin.label;
      button.addEventListener("click", () => select(id));
      options.append(button);
      buttons[id] = button;
    }
    root.append(switcher);

    async function select(id) {
      document.body.dataset.zveromaniaSkin = id;
      for (const [key, button] of Object.entries(buttons)) {
        button.setAttribute("aria-pressed", String(key === id));
      }
      if (!views.has(id)) {
        const view = document.createElement("div");
        view.className = "bk-skin-view";
        view.dataset.skin = id;
        root.append(view);
        views.set(id, view);
        view.textContent = tr("Загружаем этажи…", "Loading floors…");
      }
      for (const [key, view] of views) view.hidden = key !== id;
      const view = views.get(id);
      if (view.dataset.state === "loading" || view.dataset.state === "ready") return;
      view.dataset.state = "loading";
      view.textContent = tr("Загружаем этажи…", "Loading floors…");
      try {
        await loadComponents(id);
        view.textContent = "";
        mountHouse(view, id, houses[id]);
        view.dataset.state = "ready";
      } catch {
        view.dataset.state = "error";
        view.textContent = tr("Этажи не загрузились. Нажми на название скина, чтобы попробовать ещё раз.", "The floors didn’t load. Select the theme again to retry.");
      }
    }
    select("bakery");
  };
})();
