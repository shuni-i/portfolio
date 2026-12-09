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
    return `<img class="wardrobe-crop" alt="" src="${url}"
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

  // Load the wardrobe styles together with its markup on every site version.
  function installWardrobeStyles() {
    if (document.getElementById("wardrobe-styles")) return;
    const style = document.createElement("style");
    style.id = "wardrobe-styles";
    style.textContent = `
/* Примерочная */
.wardrobe[data-wardrobe]{margin:8px 0 28px;--wardrobe-violet:#6464d6;--wardrobe-ink:#3d3d80;--wardrobe-tile:#eae8f0;container-type:inline-size}
.wardrobe button{font:inherit;cursor:pointer}
.wardrobe button:disabled,.wardrobe fieldset:disabled button{cursor:default}
.wardrobe [hidden]{display:none}
.wardrobe-parade{padding:20px;border-radius:18px;background:#2d2b60;color:#fff}
.wardrobe-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.wardrobe .wardrobe-stat,.wardrobe .wardrobe-hint{margin:0;color:#dedcf8;font-size:13px}
.wardrobe-sw,.wardrobe-modes{display:flex;width:max-content;max-width:100%;padding:4px;gap:4px;border-radius:12px;background:var(--wardrobe-ink)}
.wardrobe-sw button,.wardrobe-modes button{border:0;border-radius:8px;padding:6px 11px;background:transparent;color:white;font-weight:600;white-space:nowrap}
.wardrobe-sw button{font-size:13px}
.wardrobe-sw button[aria-pressed="true"],.wardrobe-modes button[aria-pressed="true"]{background:#fff;color:var(--wardrobe-ink)}
.wardrobe-parade button:focus-visible,.wardrobe-fit-head button:focus-visible,.wardrobe-look-actions button:focus-visible{outline-color:#fff}
.wardrobe-row{display:flex;gap:4px;overflow-x:auto;padding:8px 0 10px;margin:8px 0;scroll-snap-type:x proximity;scrollbar-color:#a29ee1 #34336b}
.wardrobe-fig{flex:none;scroll-snap-align:start;background:none;border:0;padding:2px;color:#fff}
.wardrobe-fig span:last-child{display:block;color:#e9e6ff;font-size:13px}
.wardrobe-fig:hover .wardrobe-char{transform:translateY(-4px)}
.wardrobe-char{--s:.28;position:relative;display:block;width:calc(600px * var(--s));height:calc(740px * var(--s));overflow:hidden}
.wardrobe-char img{position:absolute;left:calc(-200px * var(--s));top:calc(-40px * var(--s));width:calc(1000px * var(--s));height:auto;max-width:none}
.wardrobe-fig .wardrobe-char{transition:transform .2s ease}
.wardrobe-fit{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:16px;
  grid-template-areas:"header header" "controls stage";margin-top:20px;padding:20px;
  border-radius:18px;background:var(--wardrobe-violet);color:#222344}
.wardrobe-fit-head{grid-area:header;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.wardrobe-stage{grid-area:stage;min-width:0;height:426px;display:grid;grid-template-rows:minmax(0,1fr) auto;
  overflow:hidden;border-radius:14px;
  background:radial-gradient(ellipse at 50% 43%,#8988f3 0%,#6e6de0 53%,var(--wardrobe-violet) 76%)}
.wardrobe-viewport{display:grid;place-items:center;overflow:hidden}
.wardrobe-viewport .wardrobe-char{--s:.5}
.wardrobe-look-actions{display:grid;justify-items:center;padding-top:8px}
.wardrobe-look-actions button{border:0;border-radius:12px;background:#ff4bec;color:#271146;padding:9px 19px;font-weight:700;box-shadow:0 4px #b226aa}
.wardrobe .wardrobe-status{font-size:12px;line-height:1.4;color:white;min-height:1.4em;margin:7px 4px 2px;text-align:center}
.wardrobe-control{grid-area:controls;min-width:0;display:flex;flex-direction:column;padding:12px;background:#fff;border-radius:14px}
.wardrobe-categories{display:flex;flex-wrap:wrap;gap:4px;padding:4px;margin-bottom:8px;border-radius:10px;background:var(--wardrobe-ink)}
.wardrobe-categories button{flex:1 1 auto;min-width:max-content;padding:6px 5px;border:0;border-radius:7px;background:transparent;color:white;font-weight:600}
.wardrobe-categories button[aria-pressed="true"]{background:white;color:var(--wardrobe-ink)}
.wardrobe-panel{flex:1;min-height:0;max-height:318px;overflow:auto;padding:5px 4px;scrollbar-color:var(--wardrobe-ink) var(--wardrobe-tile)}
.wardrobe-panel h3{font-size:15px;line-height:1.3;margin:0 0 8px}
.wardrobe-panel .wardrobe-grid+h3{margin-top:15px}
.wardrobe-panel .wardrobe-lock{margin:0 0 9px;color:#626184;font-size:13px}
.wardrobe-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin:0;border:0;padding:0;min-width:0}
.wardrobe-grid button{position:relative;min-width:0;height:76px;padding:0;overflow:hidden;border:2px solid transparent;border-radius:10px;
  background:var(--wardrobe-tile);color:var(--wardrobe-ink);font-weight:600}
.wardrobe-grid button:not(:disabled):hover,.wardrobe-grid button[aria-pressed="true"]{border-color:var(--wardrobe-ink)}
.wardrobe-grid button[aria-pressed="true"]{background:#dfddff}
.wardrobe-grid button[aria-pressed="true"]::after{content:"✓";position:absolute;right:4px;top:2px;background:#fff;
  border-radius:50%;width:17px;line-height:17px;font-weight:700;font-size:12px;color:var(--wardrobe-ink)}
.wardrobe-grid .wardrobe-char{--s:.103;margin:-8px auto 0;left:50%;margin-left:calc(-300px * var(--s))}
.wardrobe-grid .wardrobe-crop{position:absolute;height:auto;max-width:none}
.wardrobe-tile-label{position:absolute;inset:auto 0 0;padding:1px 2px;background:#fffE;color:#30305b;line-height:1.15;font-size:10px;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wardrobe-hair-grid button{display:grid;place-items:center;height:auto;aspect-ratio:1;max-height:96px}
.wardrobe-hair-grid img{width:100%;height:100%;object-fit:contain}
.wardrobe-original,.wardrobe-actions button{border:1px solid #dad7ee;border-radius:8px;padding:5px 10px;background:#fff;color:var(--wardrobe-ink)}
.wardrobe .wardrobe-original,.wardrobe .wardrobe-actions button{font-size:13px}
.wardrobe-original{margin-top:12px}
.wardrobe-original[aria-pressed="true"],.wardrobe-original:hover,.wardrobe-actions button:hover{background:#eae8ff}
.wardrobe-actions{display:flex;gap:5px;flex-wrap:wrap;padding-top:10px}
.wardrobe-reference{margin-top:18px;border-top:1px solid var(--line)}
.wardrobe-reference summary{padding:10px 0;cursor:pointer}
.wardrobe-reference>div{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.wardrobe-reference figure{margin:0}
.wardrobe-reference img{width:100%;border-radius:8px}
@container (max-width:610px){
  .wardrobe-parade{padding:14px}
  .wardrobe-fit{grid-template-columns:minmax(0,1fr);grid-template-areas:"header" "stage" "controls";gap:10px;padding:12px}
  .wardrobe-fit-head{justify-content:center}
  .wardrobe-stage{height:clamp(260px,48dvh,400px)}
  .wardrobe-control{padding:8px}
  .wardrobe-categories button{font-size:13px;padding-inline:7px}
  .wardrobe-panel{max-height:294px}
  .wardrobe-reference>div{grid-template-columns:1fr}
}
@media (max-width:390px){
  .wardrobe-modes button{font-size:14px}
  .wardrobe-fit-head{gap:6px}
  .wardrobe-grid{gap:4px}
  .wardrobe-grid .wardrobe-char{--s:.09}
}
@media (prefers-reduced-motion:reduce){.wardrobe-fig .wardrobe-char{transition:none}}
`;
    document.head.append(style);
  }

  function initWardrobe(root) {
    installWardrobeStyles();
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
      <section class="wardrobe-scene wardrobe-parade" aria-label="Парад костюмов">
        <div class="wardrobe-head"><p class="wardrobe-stat"></p><div class="wardrobe-sw"></div></div>
        <div class="wardrobe-row"></div><p class="wardrobe-hint">Выберите героя, чтобы примерить его костюм.</p>
      </section>
      <section class="wardrobe-fit" aria-label="Примерочная">
        <header class="wardrobe-fit-head">
          <div class="wardrobe-modes" role="group" aria-label="Раздел примерочной">
            <button type="button" data-mode="clothes">Одежда</button>
            <button type="button" data-mode="appearance">Внешность</button>
          </div>
          <div class="wardrobe-sw"></div>
        </header>
        <div class="wardrobe-stage">
          <div class="wardrobe-viewport"><div class="wardrobe-char" role="img"></div></div>
          <div class="wardrobe-look-actions">
            <button type="button" data-action="save">Сохранить образ</button>
            <p class="wardrobe-status" role="status"></p>
          </div>
        </div>
        <div class="wardrobe-control">
          <div class="wardrobe-categories" role="group" aria-label="Категории одежды"></div>
          <div class="wardrobe-panel"></div>
          <div class="wardrobe-actions">
            <button type="button" data-action="random">Случайный образ</button>
            <button type="button" data-action="reset">Сбросить</button>
          </div>
        </div>
      </section>
      <details class="wardrobe-reference">
        <summary>Как гардероб выглядит в игре</summary>
        <div>${references.map(([id, caption]) => `<figure>
          <a href="${BASE}screens/${id}.webp" target="_blank" rel="noopener">
            <img loading="lazy" src="${BASE}screens/${id}.webp" alt="${caption}">
          </a><figcaption>${caption}</figcaption>
        </figure>`).join("")}</div>
      </details>`;

    const parade = $(".wardrobe-parade", root);
    const row = $(".wardrobe-row", parade);
    const fit = $(".wardrobe-fit", root);
    const stage = $(".wardrobe-char", fit);
    const ctrl = $(".wardrobe-control", fit);
    const panel = $(".wardrobe-panel", ctrl);
    const categories = $(".wardrobe-categories", ctrl);
    const status = $(".wardrobe-status", fit);

    const switcher = `
      <button type="button" data-gender="boy">Мальчик</button>
      <button type="button" data-gender="girl">Девочка</button>`;
    root.querySelectorAll(".wardrobe-sw").forEach(group => {
      group.innerHTML = switcher;
      group.setAttribute("role", "group");
      group.setAttribute("aria-label", "Персонаж");
    });
    categories.innerHTML = Object.entries(CATEGORIES)
      .map(([key, name]) => button(name, `data-category="${key}"`, key === category)).join("");

    function drawParade() {
      const list = sets();
      $(".wardrobe-stat", parade).innerHTML = `<b>${list.length}</b> сетов · <b>${list.filter(set => set.h).length}</b> шапок · <b>${list.filter(set => set.w).length}</b> видов оружия`;
      row.innerHTML = list.map(set => `<button type="button" class="wardrobe-fig" data-outfit="${set.id}">
        <span class="wardrobe-char">${layers(gender, own(set))}</span><span>${set.n}</span>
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
      const tileLabel = set => `<span class="wardrobe-tile-label">${set.n}</span>`;
      let items;
      if (key === "base") {
        items = WD[gender].map(set => button(
          set.n, `data-base="${set.id}"`, !mixed && state.base === set.id,
          `<span class="wardrobe-char">${layers(gender, own(set))}</span>${tileLabel(set)}`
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
        ${locked ? `<p class="wardrobe-lock">${lockMessage}</p>` : ""}
        <fieldset class="wardrobe-grid" aria-label="${CATEGORIES[key]}" ${locked ? "disabled" : ""}>${items}</fieldset>`;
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
      return `<h3>Причёска</h3><div class="wardrobe-grid wardrobe-hair-grid" role="group" aria-label="Причёска">${styles}</div>
        <h3>Цвет</h3><div class="wardrobe-grid wardrobe-hair-grid" role="group" aria-label="Цвет волос">${colors}</div>
        <button class="wardrobe-original" type="button" data-hair="0" aria-pressed="${hair === 0}">Исходный вид</button>`;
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
