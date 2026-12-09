/* «Метаигра»: парад костюмов и примерочная. Данные сетов — в WD ниже. */
(function () {
  const WD = {"boy":[{"id":"blank","n":"Болванка","h":0,"w":0,"c":"#009ab2","hb":null,"wb":null,"lh":1,"lw":0},{"id":"s01","n":"Эльф","h":1,"w":0,"c":"#98af28","hb":[303,141,606,302],"wb":null,"lh":0,"lw":0},{"id":"s02","n":"Джинн","h":1,"w":0,"c":"#1645b2","hb":[376,129,600,318],"wb":null,"lh":0,"lw":0},{"id":"s03","n":"Призрак","h":1,"w":1,"c":"#f7dc6a","hb":[345,108,648,432],"wb":[607,242,755,633],"lh":0,"lw":0},{"id":"s04","n":"Садовник","h":1,"w":1,"c":"#e86001","hb":[369,109,634,357],"wb":[597,417,739,593],"lh":0,"lw":0},{"id":"s05","n":"Пират","h":1,"w":1,"c":"#c23e22","hb":[343,117,630,411],"wb":[589,429,713,577],"lh":0,"lw":0},{"id":"s06","n":"Кот","h":1,"w":1,"c":"#583ba9","hb":[335,153,679,403],"wb":[595,319,728,632],"lh":0,"lw":0},{"id":"s07","n":"Аквамен","h":0,"w":0,"c":"#60ccac","hb":null,"wb":null,"lh":1,"lw":1},{"id":"s08","n":"Паладин","h":1,"w":0,"c":"#6cdafb","hb":[372,112,611,396],"wb":null,"lh":0,"lw":0},{"id":"s09","n":"Сет 9","h":0,"w":0,"c":"#fe6d00","hb":null,"wb":null,"lh":1,"lw":1},{"id":"s10","n":"Волшебник","h":0,"w":0,"c":"#0453ae","hb":null,"wb":null,"lh":1,"lw":1},{"id":"s11","n":"Летучая мышь","h":1,"w":1,"c":"#6838bd","hb":[421,150,579,273],"wb":[606,428,686,585],"lh":0,"lw":0},{"id":"s12","n":"Снежный","h":1,"w":1,"c":"#468cf8","hb":[386,143,598,273],"wb":[564,290,717,646],"lh":0,"lw":0},{"id":"s13","n":"Единорог","h":1,"w":0,"c":"#163177","hb":[397,115,621,301],"wb":null,"lh":0,"lw":0},{"id":"s14","n":"Сет 14","h":0,"w":0,"c":"#fe6d00","hb":null,"wb":null,"lh":1,"lw":1},{"id":"s15","n":"Жук","h":1,"w":1,"c":"#007d31","hb":[378,124,622,364],"wb":[583,436,683,588],"lh":0,"lw":0},{"id":"s16","n":"Гонщик","h":1,"w":1,"c":"#e32545","hb":[378,168,630,390],"wb":[631,430,783,563],"lh":0,"lw":0},{"id":"s17","n":"Дракон","h":1,"w":1,"c":"#a5231d","hb":[303,111,647,393],"wb":[597,337,701,548],"lh":0,"lw":0},{"id":"s18","n":"Робот","h":1,"w":0,"c":"#f5cf1f","hb":[351,163,613,396],"wb":null,"lh":0,"lw":0},{"id":"s19","n":"Иллюзионист","h":1,"w":1,"c":"#5a2f7b","hb":[346,104,634,319],"wb":[597,399,702,569],"lh":0,"lw":0}],"girl":[{"id":"blank","n":"Болванка","h":0,"w":0,"c":"#009ab2","hb":null,"wb":null,"lh":1,"lw":0},{"id":"s01","n":"Эльф","h":1,"w":0,"c":"#98af28","hb":[303,168,606,324],"wb":null,"lh":0,"lw":0},{"id":"s02","n":"Джинн","h":1,"w":0,"c":"#1645b2","hb":[376,156,600,345],"wb":null,"lh":0,"lw":0},{"id":"s03","n":"Призрак","h":1,"w":1,"c":"#f8dc6a","hb":[345,135,648,459],"wb":[607,269,755,660],"lh":0,"lw":0},{"id":"s04","n":"Садовник","h":1,"w":1,"c":"#e86001","hb":[369,137,634,384],"wb":[597,444,739,620],"lh":0,"lw":0},{"id":"s05","n":"Пират","h":1,"w":1,"c":"#c23e22","hb":[343,144,630,438],"wb":[589,456,713,604],"lh":0,"lw":0},{"id":"s06","n":"Кот","h":0,"w":0,"c":"#583ba9","hb":null,"wb":null,"lh":1,"lw":1},{"id":"s07","n":"Аквамен","h":1,"w":1,"c":"#60ccac","hb":[311,133,659,403],"wb":[585,342,733,672],"lh":0,"lw":0},{"id":"s08","n":"Паладин","h":1,"w":0,"c":"#72defb","hb":[374,127,602,411],"wb":null,"lh":0,"lw":0},{"id":"s09","n":"Феникс","h":1,"w":0,"c":"#fe6d00","hb":[346,142,651,376],"wb":null,"lh":0,"lw":0},{"id":"s10","n":"Волшебник","h":1,"w":0,"c":"#b42d93","hb":[286,148,675,335],"wb":null,"lh":0,"lw":0},{"id":"s11","n":"Летучая мышь","h":1,"w":0,"c":"#6838be","hb":[422,177,579,300],"wb":null,"lh":0,"lw":0},{"id":"s12","n":"Снежный","h":1,"w":0,"c":"#5d9efa","hb":[421,156,586,314],"wb":null,"lh":0,"lw":0},{"id":"s13","n":"Единорог","h":1,"w":1,"c":"#f272fc","hb":[415,170,589,299],"wb":[592,473,703,616],"lh":0,"lw":0},{"id":"s14","n":"Феникс","h":1,"w":0,"c":"#fe6c00","hb":[348,163,642,371],"wb":null,"lh":0,"lw":0},{"id":"s15","n":"Жук","h":1,"w":1,"c":"#d65c9e","hb":[374,139,631,356],"wb":[595,471,691,620],"lh":0,"lw":0},{"id":"s16","n":"Гонщик","h":1,"w":1,"c":"#e32445","hb":[378,196,630,418],"wb":[631,458,783,591],"lh":0,"lw":0},{"id":"s17","n":"Дракон","h":1,"w":1,"c":"#ac2720","hb":[303,138,647,420],"wb":[597,364,701,575],"lh":0,"lw":0},{"id":"s18","n":"Робот","h":1,"w":0,"c":"#f5ce1f","hb":[351,190,613,423],"wb":null,"lh":0,"lw":0},{"id":"s19","n":"Иллюзионист","h":1,"w":1,"c":"#612c7e","hb":[346,131,634,346],"wb":[597,426,702,596],"lh":0,"lw":0}]};
  const BASE = "images/projects/wardrobe/";
  const COLOR_NAMES = ["Тёмный", "Рыжий", "Каштановый", "Светлый"];
  const CATEGORIES = { base: "Сеты", top: "Верх одежды", bottom: "Штаны", hat: "Шапки", wep: "Оружие" };
  const CLOTHING = {
    boy: {
      top: {
        s01: [388.9, 395.3, 612.8, 555.6, "rear", "front"],
        s02: [385.1, 388.3, 611.1, 540.8, "rear", "front"],
        s03: [373.7, 393.7, 620.3, 601.6, "rear", "front"],
        s04: [381.1, 393.1, 614.4, 537.9, "rear", "front"],
        s05: [383.1, 394.5, 613.2, 552.6, "rear", "front"],
        s06: [382.9, 392.0, 613.1, 534.2, "rear", "front"],
        s08: [355.9, 385.3, 644.1, 598.5, "rear", "front"],
        s11: [358.9, 360.1, 646.8, 542.4, "front"],
        s12: [363.1, 378.6, 622.0, 691.7, "front"],
        s13: [375.0, 346.1, 636.7, 544.5, "front"],
        s15: [376.0, 380.8, 616.8, 541.2, "front"],
        s16: [379.1, 386.4, 617.2, 538.0, "front"],
        s17: [320.2, 364.5, 682.0, 585.6, "rear", "front"],
        s18: [388.7, 395.5, 606.0, 538.9, "rear", "front"],
        s19: [342.5, 392.1, 653.4, 704.3, "rear", "front"],
      },
      bottom: {
        s01: [432.1, 499.0, 596.3, 745.5, "front"],
        s02: [422.9, 499.5, 597.4, 747.5, "front"],
        s03: [437.1, 477.9, 589.7, 745.6, "rear", "front"],
        s04: [431.6, 483.4, 592.2, 750.5, "rear", "front"],
        s05: [425.8, 484.9, 595.8, 746.5, "front"],
        s06: [334.2, 486.3, 597.0, 754.5, "rear", "front"],
        s08: [439.1, 492.0, 593.1, 743.9, "rear", "front"],
        s11: [435.4, 489.7, 593.6, 747.0, "front"],
        s12: [411.3, 486.1, 593.1, 747.9, "front"],
        s13: [428.4, 488.9, 593.5, 744.7, "front"],
        s15: [412.5, 482.2, 610.0, 744.7, "front"],
        s16: [437.1, 484.4, 595.5, 750.0, "front"],
        s17: [293.1, 462.0, 606.7, 757.1, "rear", "front"],
        s18: [433.7, 489.5, 597.6, 748.2, "rear", "front"],
        s19: [428.0, 484.2, 587.7, 745.3, "front"],
      },
    },
    girl: {
      top: {
        s01: [388.9, 422.4, 612.8, 582.8, "rear", "front"],
        s02: [385.1, 415.4, 611.1, 568.0, "rear", "front"],
        s03: [373.7, 421.0, 620.3, 628.9, "rear", "front"],
        s04: [381.1, 420.2, 614.4, 565.1, "rear", "front"],
        s05: [383.1, 421.6, 613.2, 579.8, "rear", "front"],
        s07: [359.6, 418.5, 642.6, 609.1, "rear", "front"],
        s08: [359.3, 404.5, 642.7, 611.4, "rear", "front"],
        s09: [362.9, 378.9, 636.8, 576.7, "rear", "front"],
        s10: [357.8, 412.0, 629.8, 750.4, "rear", "front"],
        s11: [359.1, 387.1, 647.0, 569.4, "front"],
        s12: [366.8, 405.2, 630.5, 567.3, "front"],
        s13: [385.5, 403.4, 621.6, 581.8, "front"],
        s14: [359.3, 385.9, 633.7, 571.1, "front"],
        s15: [382.0, 405.5, 613.9, 568.6, "front"],
        s16: [379.1, 414.3, 617.2, 565.9, "front"],
        s17: [320.2, 391.1, 682.0, 612.2, "rear", "front"],
        s18: [388.7, 422.5, 606.0, 565.9, "rear", "front"],
        s19: [342.5, 419.1, 656.2, 731.3, "rear", "front"],
      },
      bottom: {
        s01: [432.1, 526.1, 596.3, 772.6, "front"],
        s02: [422.9, 526.6, 597.4, 774.6, "front"],
        s03: [437.1, 505.1, 589.7, 772.9, "rear", "front"],
        s04: [431.6, 510.5, 592.2, 777.6, "rear", "front"],
        s05: [425.8, 512.0, 595.8, 773.6, "front"],
        s07: [428.5, 514.0, 591.9, 773.6, "rear", "front"],
        s08: [421.3, 483.0, 592.8, 771.0, "rear", "front"],
        s09: [432.1, 511.3, 588.2, 771.8, "rear", "front"],
        s10: [426.4, 511.1, 587.8, 772.1, "front"],
        s11: [435.6, 516.2, 593.8, 774.0, "front"],
        s12: [363.2, 512.7, 596.3, 775.7, "front"],
        s13: [432.1, 516.8, 593.8, 772.5, "front"],
        s14: [417.1, 518.1, 587.1, 776.5, "front"],
        s15: [433.0, 512.0, 594.3, 772.5, "front"],
        s16: [437.1, 512.3, 595.5, 778.0, "front"],
        s17: [293.1, 488.6, 606.7, 783.8, "rear", "front"],
        s18: [433.8, 516.5, 597.6, 775.2, "rear", "front"],
        s19: [426.1, 511.2, 587.7, 772.3, "front"],
      },
    },
  };
  const STORAGE_KEY = "portfolio.wardrobe.looks.v1";
  const $ = (selector, root) => root.querySelector(selector);
  const src = (gender, id, layer) => BASE + gender + "/" + id + "-" + layer + ".svg";
  const image = (url, className = "") => `<img class="${className}" alt="" src="${url}">`;
  const hairId = (style, color) => `hair-${style}-${color}`;

  Object.values(WD).forEach(list => {
    const seen = {};
    list.forEach(set => {
      seen[set.n] = (seen[set.n] || 0) + 1;
      if (seen[set.n] > 1) set.n += " " + seen[set.n];
    });
  });

  const sprite = (gender, id) => `${BASE}${gender}-layers.svg#${id}`;
  const mixesClothing = look => look.top !== look.base || look.bottom !== look.base;
  const hasClothing = (gender, kind, id) => id === "blank" || Object.hasOwn(CLOTHING[gender][kind], id);
  const canMixClothing = (gender, id) => hasClothing(gender, "top", id) && hasClothing(gender, "bottom", id);
  const isGarment = kind => kind === "top" || kind === "bottom";

  function garmentLayer(gender, kind, id, phase) {
    const data = CLOTHING[gender][kind][id];
    return data?.includes(phase) ? image(sprite(gender, `${id}-${kind}-${phase}`)) : "";
  }

  function mixedBody(gender, look) {
    return [
      image(sprite(gender, "body-rear")),
      garmentLayer(gender, "top", look.top, "rear"),
      garmentLayer(gender, "bottom", look.bottom, "rear"),
      image(sprite(gender, look.hair ? "body-clean" : "body-original")),
      garmentLayer(gender, "bottom", look.bottom, "front"),
      garmentLayer(gender, "top", look.top, "front")
    ].join("");
  }

  function layers(gender, look) {
    const hair = look.hair && hairId(look.hair, look.color);
    const body = mixesClothing(look) ? mixedBody(gender, look) :
      image(hair ? sprite(gender, `${look.base}-clean`) : src(gender, look.base, "base"));
    const splitPirateHat = hair && look.hat === "s05";
    const hat = splitPirateHat ? sprite(gender, "pirate-hat-front") :
      look.hat && src(gender, look.hat, "hat");
    return [
      splitPirateHat ? image(sprite(gender, "pirate-hat-rear")) : "",
      hair ? image(src(gender, hair, "back")) : "",
      body,
      hair ? image(src(gender, hair, "front")) : "",
      hat ? image(hat) : "",
      look.wep ? image(src(gender, look.wep, "wep")) : ""
    ].join("");
  }

  function crop(url, [left, top, right, bottom]) {
    const scale = 52 / Math.max(right - left, bottom - top);
    return `<img class="wd-crop" alt="" src="${url}"
      style="width:${1000 * scale}px; left:calc(50% - ${(left + right) * scale / 2}px);
      top:calc(50% - ${(top + bottom) * scale / 2}px)">`;
  }

  const getSet = (gender, id) => WD[gender].find(set => set.id === id);
  const own = set => ({ base: set.id, top: set.id, bottom: set.id, hat: set.h ? set.id : null, wep: set.w ? set.id : null });
  const defaultLook = gender => ({ ...own(getSet(gender, "s05")), hair: 0, color: 1 });
  const variant = value => Number.isInteger(value) && value >= 1 && value <= 4;
  const pick = values => values[Math.floor(Math.random() * values.length)];

  function readSaved(gender, saved) {
    const look = defaultLook(gender);
    const base = getSet(gender, saved?.base);
    if (!base) return look;
    const ownItems = own(base);
    const canMix = canMixClothing(gender, base.id);
    const clothes = {
      base: base.id,
      top: canMix && hasClothing(gender, "top", saved.top) ? saved.top : base.id,
      bottom: canMix && hasClothing(gender, "bottom", saved.bottom) ? saved.bottom : base.id
    };
    const mixed = mixesClothing(clothes);
    return {
      ...clothes,
      hat: !mixed && base.lh ? ownItems.hat : (getSet(gender, saved.hat)?.h ? saved.hat : null),
      wep: !mixed && base.lw ? ownItems.wep : (getSet(gender, saved.wep)?.w ? saved.wep : null),
      hair: variant(saved.hair) ? saved.hair : 0,
      color: variant(saved.color) ? saved.color : 1
    };
  }

  const button = (name, data, selected, content = name, extra = "") =>
    `<button type="button" ${data} title="${name}" aria-label="${name}" aria-pressed="${selected}" ${extra}>${content}</button>`;

  const references = [
    ["desktop", "Гардероб на широком экране"],
    ["mobile", "Компактный макет гардероба"],
    ["appearance", "Вкладка «Внешность»"],
    ["create", "Создание персонажа"]
  ];

  function initWardrobe(root) {
    let saved;
    try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch {}
    const looks = { boy: readSaved("boy", saved?.boy), girl: readSaved("girl", saved?.girl) };
    let gender = saved?.gender === "girl" ? "girl" : "boy";
    let mode = "clothes", category = "base";
    const look = () => looks[gender];
    const sets = () => WD[gender].slice(1);
    const active = () => getSet(gender, look().base);
    const nameOf = id => getSet(gender, id)?.n || "Без предмета";

    root.innerHTML = `
      <section class="wd-scene wd-parade" aria-label="Парад костюмов">
        <div class="wd-head"><p class="wd-stat"></p><div class="wd-sw"></div></div>
        <div class="wd-row"></div><p class="wd-hint">Выберите героя, чтобы примерить его костюм.</p>
      </section>
      <section class="wd-fit" aria-label="Примерочная">
        <header class="wd-fit-head">
          <div class="wd-modes" role="group" aria-label="Раздел примерочной">
            <button type="button" data-mode="clothes">Одежда</button>
            <button type="button" data-mode="appearance">Внешность</button>
          </div>
          <div class="wd-sw"></div>
        </header>
        <div class="wd-stage">
          <div class="wd-viewport"><div class="wd-char" role="img"></div></div>
          <div class="wd-look-actions">
            <button type="button" data-action="save">Сохранить образ</button>
            <p class="wd-status" role="status"></p>
          </div>
        </div>
        <div class="wd-control">
          <div class="wd-categories" role="group" aria-label="Категории одежды"></div>
          <div class="wd-panel"></div>
          <div class="wd-actions">
            <button type="button" data-action="random">Случайный образ</button>
            <button type="button" data-action="reset">Сбросить</button>
          </div>
        </div>
      </section>
      <details class="wd-reference">
        <summary>Как гардероб выглядит в игре</summary>
        <div>${references.map(([id, caption]) => `<figure>
          <a href="${BASE}screens/${id}.webp" target="_blank" rel="noopener">
            <img loading="lazy" src="${BASE}screens/${id}.webp" alt="${caption}">
          </a><figcaption>${caption}</figcaption>
        </figure>`).join("")}</div>
      </details>`;

    const parade = $(".wd-parade", root);
    const row = $(".wd-row", parade);
    const fit = $(".wd-fit", root);
    const stage = $(".wd-char", fit);
    const ctrl = $(".wd-control", fit);
    const panel = $(".wd-panel", ctrl);
    const categories = $(".wd-categories", ctrl);
    const status = $(".wd-status", fit);

    const switcher = `
      <button type="button" data-gender="boy">Мальчик</button>
      <button type="button" data-gender="girl">Девочка</button>`;
    root.querySelectorAll(".wd-sw").forEach(group => {
      group.innerHTML = switcher;
      group.setAttribute("role", "group");
      group.setAttribute("aria-label", "Персонаж");
    });
    categories.innerHTML = Object.entries(CATEGORIES)
      .map(([key, name]) => button(name, `data-category="${key}"`, key === category)).join("");

    function drawParade() {
      const list = sets();
      $(".wd-stat", parade).innerHTML = `<b>${list.length}</b> сетов · <b>${list.filter(set => set.h).length}</b> шапок · <b>${list.filter(set => set.w).length}</b> видов оружия`;
      row.innerHTML = list.map(set => `<button type="button" class="wd-fig" data-outfit="${set.id}">
        <span class="wd-char">${layers(gender, own(set))}</span><span>${set.n}</span>
      </button>`).join("");
      row.scrollLeft = 0;
    }

    function drawClothes() {
      const state = look();
      const base = active();
      const key = category;
      const mixed = mixesClothing(state);
      const garment = isGarment(key);
      const locked = garment ? !canMixClothing(gender, base.id) :
        !mixed && ((key === "hat" && base.lh) || (key === "wep" && base.lw));
      const tileLabel = set => `<span class="wd-tile-label">${set.n}</span>`;
      let items;
      if (key === "base") {
        items = WD[gender].map(set => button(
          set.n, `data-base="${set.id}"`, !mixed && state.base === set.id,
          `<span class="wd-char">${layers(gender, own(set))}</span>${tileLabel(set)}`
        )).join("");
      } else if (garment) {
        items = button("Без предмета", 'data-garment="blank"', state[key] === "blank", "∅");
        items += sets().filter(set => hasClothing(gender, key, set.id)).map(set => button(
          set.n, `data-garment="${set.id}"`, state[key] === set.id,
          crop(sprite(gender, `${set.id}-${key}`), CLOTHING[gender][key][set.id]) + tileLabel(set)
        )).join("");
      } else {
        const availability = key === "hat" ? "h" : "w";
        const bounds = key === "hat" ? "hb" : "wb";
        items = button("Без предмета", 'data-piece=""', !state[key], "∅");
        items += sets().filter(set => set[availability]).map(set => button(
          set.n, `data-piece="${set.id}"`, state[key] === set.id,
          crop(src(gender, set.id, key), set[bounds]) + tileLabel(set)
        )).join("");
      }
      const heading = key === "base" && mixed ? "Смешанный образ" :
        garment && state[key] === "blank" ? "Без предмета" : nameOf(state[key]);
      const lockMessage = garment ?
        "Этот костюм доступен целиком. Выберите другой сет, чтобы комбинировать одежду." :
        "Для этого сета предмет входит в костюм.";
      return `<h3>${heading}</h3>
        ${locked ? `<p class="wd-lock">${lockMessage}</p>` : ""}
        <fieldset class="wd-grid" aria-label="${CATEGORIES[key]}" ${locked ? "disabled" : ""}>${items}</fieldset>`;
    }

    function drawAppearance() {
      const { hair, color } = look();
      const thumb = (style, shade) => image(src(gender, hairId(style, shade), "thumb"));
      const styles = [1, 2, 3, 4].map(style => button(
        `Причёска ${style}`, `data-hair="${style}"`, hair === style, thumb(style, color)
      )).join("");
      const colors = [1, 2, 3, 4].map(shade => button(
        COLOR_NAMES[shade - 1], `data-color="${shade}"`, Boolean(hair) && color === shade, thumb(hair || 1, shade)
      )).join("");
      return `<h3>Причёска</h3><div class="wd-grid wd-hair-grid" role="group" aria-label="Причёска">${styles}</div>
        <h3>Цвет</h3><div class="wd-grid wd-hair-grid" role="group" aria-label="Цвет волос">${colors}</div>
        <button class="wd-original" type="button" data-hair="0" aria-pressed="${hair === 0}">Исходный вид</button>`;
    }

    function drawFit({ keepScroll = true } = {}) {
      const state = look();
      stage.innerHTML = layers(gender, state);
      const outfitName = mixesClothing(state) ? "смешанный образ" : active().n;
      stage.setAttribute("aria-label", `${gender === "girl" ? "Девочка" : "Мальчик"}, ${outfitName}`);
      categories.hidden = mode !== "clothes";
      fit.querySelectorAll("[data-mode]").forEach(b => b.setAttribute("aria-pressed", b.dataset.mode === mode));
      categories.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.category === category));
      root.querySelectorAll("[data-gender]").forEach(b => b.setAttribute("aria-pressed", b.dataset.gender === gender));
      const scrollTop = keepScroll ? panel.scrollTop : 0;
      const focused = panel.contains(document.activeElement) ? document.activeElement : null;
      const [attribute] = focused ? Object.keys(focused.dataset) : [];
      const value = attribute && focused.dataset[attribute];
      panel.innerHTML = mode === "clothes" ? drawClothes() : drawAppearance();
      panel.scrollTop = scrollTop;
      if (attribute) [...panel.querySelectorAll("button")]
        .find(b => b.dataset[attribute] === value)?.focus({ preventScroll: true });
    }

    function randomize() {
      const list = sets();
      const set = pick(list);
      const items = own(set);
      Object.assign(look(), items, {
        hat: set.lh ? items.hat : pick([null, ...list.filter(s => s.h).map(s => s.id)]),
        wep: set.lw ? items.wep : pick([null, ...list.filter(s => s.w).map(s => s.id)]),
        hair: pick([1, 2, 3, 4]),
        color: pick([1, 2, 3, 4])
      });
    }

    root.addEventListener("click", event => {
      const target = event.target.closest("button");
      if (!target) return;
      const data = target.dataset;
      let keepScroll = true;

      if (data.action === "save") {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...looks, gender }));
          status.textContent = "Образ сохранён в этом браузере";
        } catch {
          status.textContent = "Браузер не разрешил сохранить образ";
        }
        return;
      }
      status.textContent = "";

      if (data.gender) {
        if (data.gender === gender) return;
        gender = data.gender;
        drawParade();
        keepScroll = false;
      } else if (data.outfit) {
        Object.assign(look(), own(getSet(gender, data.outfit)));
        mode = "clothes";
        category = "base";
        keepScroll = false;
        fit.scrollIntoView({ block: "start" });
      } else if (data.mode) {
        mode = data.mode;
        keepScroll = false;
      } else if (data.category) {
        category = data.category;
        keepScroll = false;
      } else if (data.action === "random") {
        randomize();
      } else if (data.action === "reset") {
        Object.assign(look(), defaultLook(gender));
      } else if (data.base) {
        Object.assign(look(), own(getSet(gender, data.base)));
      } else if ("garment" in data) {
        const state = look();
        state[category] = data.garment;
        if (!mixesClothing(state)) {
          const set = active();
          if (set.lh) state.hat = own(set).hat;
          if (set.lw) state.wep = own(set).wep;
        }
      } else if ("piece" in data) {
        look()[category] = data.piece || null;
      } else if ("hair" in data) {
        look().hair = Number(data.hair);
      } else if ("color" in data) {
        if (!look().hair) look().hair = 1;
        look().color = Number(data.color);
      }
      drawFit({ keepScroll });
    });

    new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const scale = Math.min(width / 600, height / 740);
      stage.style.setProperty("--s", scale.toFixed(4));
    }).observe(stage.parentElement);
    drawParade();
    drawFit();
  }

  window.initWardrobe = initWardrobe;
})();
