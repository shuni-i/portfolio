/* Математические гонки — единое окно персонажей: ракурсы, скины и круговые анимации */
(function () {
  const ASSETS = "images/projects/math-racers/";
  const DIRS = ["left-up", "up", "right-up", "left", "right", "left-down", "down", "right-down"];
  // Кольцо непрерывного вращения по часовой стрелке
  const RING = ["up", "right-up", "right", "right-down", "down", "left-down", "left", "left-up"];
  const ARROWS = {
    "left-up": "↖", "up": "↑", "right-up": "↗",
    "left": "←", "right": "→",
    "left-down": "↙", "down": "↓", "right-down": "↘"
  };
  const SKIN_LABELS = { base: "Базовый", "skin-1": "Скин 1" };

  const CHARACTERS = [
    { id: "cat", prefix: "cat", name: "Котик-Молния", skins: ["base", "skin-1"], round: "round-cat.gif", accent: "#7a3cff", tint: "#f3edff" },
    { id: "bunny", prefix: "bunny", name: "Кролик-Квики", skins: ["base", "skin-1"], round: "round-bunny.gif", accent: "#00aebd", tint: "#e6fbfd" },
    { id: "monkey", prefix: "monkey", name: "Мартышка-Рейсер", skins: ["base", "skin-1"], round: "round-monkey.gif", accent: "#e02a8c", tint: "#fff0f8" },
    { id: "croco", prefix: "croco", name: "Крокодил-Турбо", skins: ["base", "skin-1"], round: "round-croco.gif", accent: "#169a3e", tint: "#ebfaee" },
    { id: "eagle", prefix: "eagle-boss", name: "БОСС-Орёл", skins: ["base"], round: "round-eagle.gif", accent: "#e05200", tint: "#fff1e7" }
  ];

  function fileFor(ch, skin, dir) {
    const skinPart = skin === "base" ? "basic" : skin;
    return `${ASSETS}sprites/${ch.prefix}-${skinPart}-${dir}.webp`;
  }

  function angleLabel(dir) {
    if (dir === "up") return "Прямой вид сзади";
    if (dir === "down") return "Прямой вид спереди";
    if (dir === "left" || dir === "right") return "Боковой ракурс";
    return "Изометрический ракурс";
  }

  const TILE_SVG = `<svg class="rc-tile-bg" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
    <g fill="none" stroke="#5b2be0" stroke-opacity=".14" stroke-width="1.4">
      <path d="M200 110 330 175 200 240 70 175Z"/>
      <path d="M200 145 265 177.5 200 210 135 177.5Z"/>
      <path d="M200 40 395 137.5M200 40 5 137.5M200 240 395 337.5M200 240 5 337.5"/>
      <path d="M135 77.5 135 287.5M265 77.5 265 287.5M70 110 70 320M330 110 330 320"/>
    </g>
  </svg>`;

  function initRacers(root) {
    let charIndex = 0;
    let skin = "base";
    let dir = "left-down";
    let mode = location.hash === "#round" ? "round" : "angles"; // "angles" | "round"
    let spinning = false;
    let spinTimer = null;

    root.innerHTML = `
      <div class="rc-stats" aria-label="Объём работы">
        <span><strong>5</strong> персонажей</span>
        <span><strong>8</strong> ракурсов</span>
        <span>Базовые и дополнительные скины · циклы ROUND</span>
      </div>
      <div class="rc-mode-bar" role="group" aria-label="Режим окна">
        <button type="button" class="rc-main-mode" data-main-mode="angles" aria-pressed="true">Ракурсы и скины</button>
        <button type="button" class="rc-main-mode" data-main-mode="round" aria-pressed="false">Круговые анимации</button>
      </div>
      <div class="rc-chars" role="group" aria-label="Выбор персонажа"></div>
      <div class="rc-main">
        <figure class="rc-stage-card">
          <div class="rc-stage">
            ${TILE_SVG}
            <img class="rc-hero-img" src="" alt="" width="514" height="514">
          </div>
          <figcaption class="rc-caption">
            <span class="rc-dir-title"></span>
            <code class="rc-file"></code>
          </figcaption>
        </figure>
        <div class="rc-controls">
          <div class="rc-angle-panel">
            <div class="rc-control-block">
              <p class="rc-label">Ракурс камеры <span>— компас или стрелки ← →</span></p>
              <div class="rc-compass" role="group" aria-label="Выбор ракурса на компасе"></div>
            </div>
            <div class="rc-control-block">
              <p class="rc-label">Облик персонажа</p>
              <div class="rc-skins" role="group" aria-label="Выбор скина"></div>
            </div>
            <div class="rc-view-btns" role="group" aria-label="Режим просмотра ракурсов">
              <button type="button" class="rc-mode-btn" data-mode="single" aria-pressed="true">Один ракурс</button>
              <button type="button" class="rc-mode-btn" data-mode="grid" aria-pressed="false">Все 8 сразу</button>
            </div>
          </div>
          <div class="rc-round-panel" hidden>
            <p class="rc-round-kicker">Цикл ROUND · 15 секунд</p>
            <h3 class="rc-round-name"></h3>
            <p class="rc-round-desc">Длинный цикл для презентации обликов: видны ракурсы машинки сверху и в изометрии, смена скинов и эффект ускорения с пламенем.</p>
            <p class="rc-round-tip">Выбери другого героя наверху — анимация переключится прямо на этой сцене.</p>
          </div>
        </div>
      </div>
      <div class="rc-all" hidden></div>
    `;

    const els = {
      chars: root.querySelector(".rc-chars"),
      stage: root.querySelector(".rc-stage"),
      heroImg: root.querySelector(".rc-hero-img"),
      dirTitle: root.querySelector(".rc-dir-title"),
      file: root.querySelector(".rc-file"),
      compass: root.querySelector(".rc-compass"),
      skins: root.querySelector(".rc-skins"),
      anglePanel: root.querySelector(".rc-angle-panel"),
      roundPanel: root.querySelector(".rc-round-panel"),
      roundName: root.querySelector(".rc-round-name"),
      all: root.querySelector(".rc-all"),
      mainModeBtns: Array.from(root.querySelectorAll(".rc-main-mode")),
      modeBtns: Array.from(root.querySelectorAll(".rc-mode-btn"))
    };

    function buildCharTabs() {
      els.chars.innerHTML = CHARACTERS.map((ch, i) => `
        <button type="button" class="rc-char-btn" data-char="${i}" aria-pressed="${i === charIndex}">
          <img src="${fileFor(ch, "base", "down")}" alt="" width="56" height="56" loading="lazy">
          <span>${ch.name}</span>
        </button>`).join("");
    }

    function buildCompass() {
      const pos = ["left-up", "up", "right-up", "left", null, "right", "left-down", "down", "right-down"];
      els.compass.innerHTML = pos.map(d => d
        ? `<button type="button" class="rc-comp-btn" data-dir="${d}" aria-label="Ракурс ${d}" title="${d}" aria-pressed="${d === dir}">${ARROWS[d]}</button>`
        : `<button type="button" class="rc-spin-btn" data-spin aria-label="Запустить автоповорот" title="Поворот на 360°">▶</button>`
      ).join("");
    }

    function buildSkins() {
      const ch = CHARACTERS[charIndex];
      els.skins.innerHTML = ch.skins.map(s => `
        <button type="button" class="rc-skin-btn" data-skin="${s}" aria-pressed="${s === skin}" style="--rc-skin-accent:${ch.accent}">
          <img src="${fileFor(ch, s, "down")}" alt="" width="64" height="64" loading="lazy">
          <span>${SKIN_LABELS[s]}</span>
        </button>`).join("");
    }

    function renderGrid(ch) {
      els.all.innerHTML = `<div class="rc-grid">${DIRS.map(d => `
        <button type="button" class="rc-grid-item${d === dir ? " is-active" : ""}" data-grid-dir="${d}">
          <span class="rc-grid-img"><img src="${fileFor(ch, skin, d)}" alt="${ch.name} — ${SKIN_LABELS[skin]}, ракурс ${d}" width="257" height="257" loading="lazy"></span>
          <code>${d}</code>
        </button>`).join("")}</div>`;
    }

    function update() {
      const ch = CHARACTERS[charIndex];
      if (!ch.skins.includes(skin)) skin = ch.skins[0];
      root.style.setProperty("--rc-accent", ch.accent);
      root.style.setProperty("--rc-tint", ch.tint);
      els.stage.style.setProperty("--rc-tint", ch.tint);

      els.chars.querySelectorAll(".rc-char-btn").forEach((b, i) => b.setAttribute("aria-pressed", String(i === charIndex)));
      els.mainModeBtns.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.mainMode === mode)));

      const isRound = mode === "round";
      els.anglePanel.hidden = isRound;
      els.roundPanel.hidden = !isRound;
      els.heroImg.classList.toggle("is-round", isRound);

      if (isRound) {
        els.all.hidden = true;
        const target = ASSETS + ch.round;
        if (els.heroImg.getAttribute("src") !== target) els.heroImg.src = target;
        els.heroImg.alt = `${ch.name} — круговая анимация ROUND с ракурсами и скинами`;
        els.roundName.textContent = ch.name;
        els.dirTitle.textContent = `Круговая анимация · ${ch.name}`;
        els.file.textContent = ch.round;
      } else {
        els.compass.querySelectorAll("[data-dir]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.dir === dir)));
        const skinBtns = els.skins.querySelectorAll(".rc-skin-btn");
        if (skinBtns.length !== ch.skins.length || (skinBtns[0] && skinBtns[0].dataset.skin !== ch.skins[0])) {
          buildSkins();
        } else {
          skinBtns.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.skin === skin)));
        }
        els.heroImg.src = fileFor(ch, skin, dir);
        els.heroImg.alt = `${ch.name}, ${SKIN_LABELS[skin].toLowerCase()} — ракурс ${dir}`;
        els.dirTitle.textContent = `${angleLabel(dir)} · ${ARROWS[dir]}`;
        els.file.textContent = `${ch.prefix}-${skin === "base" ? "basic" : skin}-${dir}.webp`;

        const isGrid = els.modeBtns[1].getAttribute("aria-pressed") === "true";
        els.all.hidden = !isGrid;
        if (isGrid) renderGrid(ch);
        els.modeBtns[0].setAttribute("aria-pressed", String(!isGrid));
        els.modeBtns[1].setAttribute("aria-pressed", String(isGrid));

        DIRS.forEach(d => { const im = new Image(); im.src = fileFor(ch, skin, d); });
      }
    }

    function stopSpin() {
      spinning = false;
      clearInterval(spinTimer);
      spinTimer = null;
      const btn = els.compass.querySelector("[data-spin]");
      if (btn) { btn.textContent = "▶"; btn.setAttribute("aria-label", "Запустить автоповорот"); btn.classList.remove("is-spinning"); }
    }

    function toggleSpin() {
      if (spinning) { stopSpin(); return; }
      spinning = true;
      const btn = els.compass.querySelector("[data-spin]");
      if (btn) { btn.textContent = "❚❚"; btn.setAttribute("aria-label", "Остановить автоповорот"); btn.classList.add("is-spinning"); }
      spinTimer = setInterval(() => {
        dir = RING[(RING.indexOf(dir) + 1) % RING.length];
        update();
      }, 320);
    }

    root.addEventListener("click", e => {
      const mm = e.target.closest("[data-main-mode]");
      if (mm) {
        stopSpin();
        mode = mm.dataset.mainMode;
        update();
        return;
      }
      const charBtn = e.target.closest("[data-char]");
      if (charBtn) {
        stopSpin();
        charIndex = Number(charBtn.dataset.char);
        skin = CHARACTERS[charIndex].skins[0];
        buildSkins();
        update();
        return;
      }
      if (mode !== "angles") return;
      const dirBtn = e.target.closest("[data-dir]");
      if (dirBtn) {
        stopSpin();
        dir = dirBtn.dataset.dir;
        update();
        return;
      }
      if (e.target.closest("[data-spin]")) { toggleSpin(); return; }
      const skinBtn = e.target.closest("[data-skin]");
      if (skinBtn) {
        stopSpin();
        skin = skinBtn.dataset.skin;
        update();
        return;
      }
      const modeBtn = e.target.closest(".rc-mode-btn");
      if (modeBtn) {
        stopSpin();
        els.modeBtns.forEach(b => b.setAttribute("aria-pressed", String(b === modeBtn)));
        update();
        return;
      }
      const gridBtn = e.target.closest("[data-grid-dir]");
      if (gridBtn) {
        stopSpin();
        dir = gridBtn.dataset.gridDir;
        els.modeBtns[0].setAttribute("aria-pressed", "true");
        els.modeBtns[1].setAttribute("aria-pressed", "false");
        update();
        els.stage.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    });

    root.tabIndex = 0;
    root.addEventListener("keydown", e => {
      if (mode !== "angles") return;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        stopSpin();
        const step = e.key === "ArrowRight" ? 1 : -1;
        dir = RING[(RING.indexOf(dir) + step + RING.length) % RING.length];
        update();
      }
    });

    buildCharTabs();
    buildCompass();
    buildSkins();
    update();
  }

  window.initRacers = initRacers;
})();
