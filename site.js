/* ====== EDIT SITE CONTENT HERE ====== */
const SITE = {
  name: "alexandra shchedrova",
  alias: "shuni",
  telegram: "https://t.me/shuni_i",
  contacts: [
    { label: "email me", href: "mailto:sashashedrova@gmail.com" }
  ],
  about: {
    role: "illustrator and designer",
    text: "i illustrate for books, brands, and publications. i’m open to new projects.",
    featured: 14
  }
};

// Store project images in images/projects/.
const RACERS = "images/projects/math-racers/";
const SCRATCH_ASSETS = "images/projects/scratch/";
const scratchSlide = (name, h, alt) => ({ img: `${SCRATCH_ASSETS}${name}.webp`, w: 1600, h, alt });

const SCRATCH_MOTION = SCRATCH_ASSETS + "motion/";
const SCRATCH_LEGAL = "";
const SCRATCH_TV_ANIMATIONS = {
  // "cody-tv-1": "cody-wink.webp",
};
const scratchImage = (name, alt = "", attributes = 'loading="lazy"') =>
  `<img src="${SCRATCH_MOTION}${name}.svg" alt="${alt}" ${attributes}>`;

function scratchCopy(name, description) {
  return `<picture class="scratch-description">
    <source media="(max-width: 800px)" srcset="${SCRATCH_MOTION}${name}-copy-mobile.svg">
    ${scratchImage(name + "-copy", description)}
  </picture>`;
}

function scratchEmotion(name, label) {
  const animation = SCRATCH_TV_ANIMATIONS[name];
  const original = scratchImage(name, label);
  if (!animation) return original;
  return `<picture>
    <source media="(prefers-reduced-motion: no-preference)" srcset="${SCRATCH_MOTION}${animation}">
    ${original}
  </picture>`;
}

function scratchCharacter({ name, title, description, screens = 0 }) {
  const emotions = Array.from({ length: screens }, (_, index) =>
    scratchEmotion(`${name}-tv-${index + 1}`, `${title} — эмоция ${index + 1}`)
  ).join("");
  return `<section class="scratch-character scratch-${name}" lang="ru" aria-label="${title}">
    <div class="scratch-character-inner">
      <div class="scratch-character-art">${scratchImage(name)}</div>
      <div class="scratch-character-copy">
        <h2>${scratchImage(name + "-name", title)}</h2>
        ${scratchCopy(name, description)}
      </div>
    </div>
    ${screens ? `<div class="scratch-expressions" aria-label="Эмоции">${emotions}</div>` : ""}
  </section>`;
}

const SCRATCH_SECTIONS = {
  hero: () => `<figure class="scratch-hero" lang="ru">
    <div class="scratch-hero-stage">
      ${scratchImage("banner", "Учи.ру — Программирование Scratch", 'fetchpriority="high"')}
      <div class="scratch-bubble scratch-bubble-bloxy">${scratchImage("bubble-bloxy", "", 'decoding="async"')}</div>
      <div class="scratch-bubble scratch-bubble-cody">${scratchImage("bubble-cody", "", 'decoding="async"')}</div>
    </div>
  </figure>`,
  course: () => `<section class="scratch-course" lang="ru">
    <h2>${scratchImage("course-name", "Программирование Scratch")}</h2>
    ${scratchCopy("course", "Обучающий интерактивный онлайн-курс для учеников младших классов. С его помощью школьники узнают, как устроена визуальная среда программирования Scratch. По ходу игрового сюжета дети научатся составлять алгоритмы и создавать собственные проекты, разовьют логическое мышление и сделают первый шаг к перспективной профессии.")}
  </section>`,
  cody: () => scratchCharacter({
    name: "cody", title: "Коди", screens: 5,
    description: "Главный герой, юный изобретатель из далекой галактики Скретч. На летающем аппарате он путешествует по космосу и преследует зловредного вируса Глюкотрона. Коди сообразителен и дружелюбен. Его цель — познакомить игрока с визуальным программированием, а заодно — спасти галактику."
  }),
  bloxy: () => scratchCharacter({
    name: "bloxy", title: "Блокси", screens: 4,
    description: "Очаровательный робот. Сопровождает своего друга Коди в космическом путешествии, борется со злом и мечтает сделать галактику Скретч безопасной и процветающей. Его роль в игре — нарративная, он сообщает об опасности или удачном выполнении задания."
  }),
  glitchotron: () => scratchCharacter({
    name: "glitchotron", title: "Глюкотрон",
    description: "Глюкотрон — опасный компьютерный вирус и антигерой в истории. Его намерения ужасны: устроить бардак в разных галактиках, а потом и вовсе уничтожить Вселенную. Он хитёр и непредсказуем, но его можно победить — с помощью программирования."
  }),
  legal: () => `<footer class="scratch-legal">${SCRATCH_LEGAL}</footer>`
};

const HEROES_ASSETS = "images/projects/heroes-castles/";
const heroesImage = (file, dimensions, alt, caption) => ({
  img: HEROES_ASSETS + file + ".webp",
  w: dimensions[0],
  h: dimensions[1],
  alt,
  caption
});

const HEROES_COMPONENTS = [
  { file: "middleages", label: "Средневековье", w: 1300, h: 820, detail: "Каменные замки, башни и мельницы с синими крышами." },
  { file: "genies", label: "Мир джиннов", w: 1300, h: 820, detail: "Круглые купола, тёплая палитра и бирюзовые детали." },
  { file: "asia", label: "Восточная архитектура", w: 1300, h: 820, detail: "Многоярусные крыши, красные фасады и цветущие деревья." },
  { file: "goth", label: "Готика", w: 1300, h: 820, detail: "Остроконечные башни, фиолетовые оттенки и тёмные деревья." },
  { file: "zones", label: "Ландшафт", w: 1149, h: 520, detail: "Ячейки суши и воды, береговые стыки и облака." },
  { file: "click-zones", label: "Интерактивные ячейки", w: 819, h: 270, detail: "Шахта, участок для строительства и два вида ячеек с гнездом." }
];

const PROJECTS = [
  { id: "pekarnya-prizov", title: "zveromania", year: "", role: "",
    cover: "images/projects/bakery-cover.webp",
    intro: "explore three themed houses. select a silhouette to reveal its character.",
    blocks: [
      { interactive: "bakery" }
    ] },
  { id: "metagame-kostyumy", title: "metagame: costumes and assets", year: "", role: "",
    cover: "images/projects/wardrobe-cover.webp",
    intro: "for legends of the zavrs, i illustrated the main character assets and designed a core set of costumes for both the girl and boy characters.",
    blocks: [
      { interactive: "wardrobe" },
      { text: "pick a full outfit or mix and match tops, pants, hats, and weapons. use the appearance tab to change the hairstyle and hair color." }
    ] },
  { id: "scratch-programming", title: "scratch programming",
    cover: SCRATCH_ASSETS + "cover.webp",
    intro: "an interactive uchi.ru course that teaches visual programming through a space adventure.",
    blocks: [
      { scratch: "hero" },
      { scratch: "course" },
      { scratch: "cody" },
      { scratch: "bloxy" },
      { video: SCRATCH_ASSETS + "trailer.mp4", title: "scratch trailer", optional: true },
      { scratch: "glitchotron" },
      scratchSlide("level-1", 1004, "level 1: spaceship, asteroids, and planet illustrations"),
      scratchSlide("level-2", 1004, "level 2: an alien landscape and six frog color variants"),
      scratchSlide("level-3", 1004, "level 3: block breaker and flying game assets"),
      scratchSlide("level-4", 1004, "level 4: mazes, robots, and power-ups"),
      scratchSlide("level-5", 1122, "level 5: alien sprites and the final encounter with glitchotron"),
      { video: SCRATCH_ASSETS + "gameplay.mp4", poster: SCRATCH_ASSETS + "gameplay-poster.webp", title: "scratch gameplay" },
      { scratch: "legal" }
    ] },
  { id: "heroes-castles", title: "Герои и замки", lang: "ru",
    role: "Учи.ру · проектирование карты, визуальное направление и иллюстрации",
    cover: HEROES_ASSETS + "cover.webp",
    intro: "Я адаптировала шестиугольную карту под поле 3740 × 3430 px, разработала визуальный стиль построек и отрисовала их для игры.",
    blocks: [
      { video: HEROES_ASSETS + "add3.mp4", poster: HEROES_ASSETS + "intro-poster.webp",
        title: "Герои и замки", autoplay: true, w: 824, h: 370 },
      { video: HEROES_ASSETS + "process.mp4", poster: HEROES_ASSETS + "process-poster.webp",
        title: "Скринкаст сборки карты в Figma", playLabel: "Смотреть скринкаст",
        caption: "Сборка карты в Figma · 46 сек.", w: 968, h: 720, eager: true },
      { heading: "Разработка карты", blocks: [
        { text: "Главная сложность заключалась в том, чтобы уложить карту в заданный формат 3740 × 3430 px. Я рассчитала шаг шестиугольной сетки и проверила, как её участки будут выглядеть в игровом окне 1920 × 1080 px." },
        { mapStudy: [
          { img: HEROES_ASSETS + "phone-grid.webp",
            alt: "Телефон с цветной сеткой из шестиугольников",
            caption: "Проверяю цветную сетку на телефоне" },
          { img: HEROES_ASSETS + "cell-diagram.webp", fallback: HEROES_ASSETS + "grid-system.svg",
            alt: "Постройка на шестиугольной ячейке 170 × 196 пикселей с указанием высоты до 294 пикселей",
            caption: "Ячейка 170 × 196 px задаёт место постройки. Контейнер определяет, сколько места ей отведено на карте. Силуэт здания местами выходит за контур контейнера — так постройка выглядит объёмной, а соседние объекты остаются читаемыми." }
        ] },
        { text: "Я подбирала плагины для сборки сетки в Figma и оформляла постройки как компоненты. На фрагменте из игры видно, как рядом читаются замок, его территория и свободная ячейка." }
      ] },
      { heading: "Постройки и компоненты карты", blocks: [
        { text: "Я разработала четыре визуальных направления для построек. Силуэты и палитры различаются, а размер ячейки остаётся общим. Ландшафт и интерактивные объекты собраны из отдельных компонентов." },
        { slides: HEROES_COMPONENTS }
      ] },
      { screenshots: ["game-01", "game-02", "game-03", "game-04"] },
      { heading: "Как выглядит игра", blocks: [
        { columns: [
          { video: HEROES_ASSETS + "choose-castle.mp4", poster: HEROES_ASSETS + "choose-poster.webp",
            title: "Выбор замка в игре", playLabel: "Смотреть выбор замка", caption: "Выбор замка · 13 сек.", w: 640, h: 360 },
          { video: HEROES_ASSETS + "gameplay.mp4", poster: HEROES_ASSETS + "gameplay-poster.webp",
            title: "Карта в игре", playLabel: "Смотреть карту в игре", caption: "Карта в игре · 16 сек.", w: 640, h: 360 }
        ] }
      ] }
    ]
  },
  { id: "math-racers", title: "Математические гонки", lang: "ru",
    role: "Учи.ру · персонажи в ракурсах, скины, подготовка к анимации, гайд и раскадровка",
    cover: RACERS + "cover.webp",
    intro: "Образовательный курс-гонка для учеников начальной школы: чем быстрее ребёнок решает примеры, тем быстрее едет его машинка. Я рисовала гонщиков, машинки и скины, подготовила спрайты и гайд для команды, а для трейлера сделала раскадровку.",
    blocks: [
      { video: RACERS + "trailer-full.mp4", optional: true, poster: RACERS + "trailer-poster.webp",
        title: "Проморолик «Математические гонки»", playLabel: "Смотреть трейлер",
        w: 1920, h: 1080 },
      { heading: "Раскадровка трейлера", blocks: [
        { racersSteps: [
          ["Раскадровка", "Моя работа: композиция и последовательность кадров."],
          ["Анимация трейлера", "Работа команды."]
        ] },
        { storyboard: true, columns: [
          { img: RACERS + "storyboard-01.webp", optional: true, alt: "Кадр раскадровки: персонаж с кубком за первое место" },
          { img: RACERS + "storyboard-02.webp", optional: true, alt: "Кадр раскадровки: гонщик рядом с кубками" },
          { img: RACERS + "storyboard-03.webp", optional: true, alt: "Крупный план гонщика в раскадровке" }
        ] }
      ] },
      { heading: "Эскизы персонажей и трассы", blocks: [
        { text: "В эскизах я проверяла силуэты зверят и машинок, а также разные темы трассы. Для игры выбрали спортивные картинги с силуэтами, которые хорошо читаются сверху." },
        { img: RACERS + "sketches.webp", fallback: RACERS + "sketch-cars.webp",
          alt: "Лист эскизов гонщиков, машинок и трассы" }
      ] },
      { heading: "Персонажи и анимация", blocks: [
        { racersSteps: [
          ["Задача", "Сделать гонщиков узнаваемыми на трассе с любого ракурса и подготовить облики, которые можно менять в игре."],
          ["Моё решение", "Я вручную отрисовала по 8 ракурсов для каждого из 5 гонщиков, сделала скины и подготовила изображения для анимации."]
        ] },
        { interactive: "racers" },
        { text: "Круговые циклы персонажей · аниматор команды." }
      ] },
      { heading: "Гайд по персонажам", blocks: [
        { racersGuide: true }
      ] },
      { heading: "Карта и сборка трассы", blocks: [
        { racersSteps: [
          ["Задача", "Нужно было доставлять игровые ассеты всем игрокам через сервер и обновлять карту в реальном времени."],
          ["Решение и мой вклад", "Трассу собирали в Tiled. Я подготовила спрайты гонщиков и машинок в согласованном масштабе для этой сборки."],
          ["Почему так", "Единый размер тайлов и согласованные ассеты позволяют менять элементы трассы по частям: обновление карты не требует заново рисовать сцену."]
        ] },
        { video: RACERS + "tiled-process.mp4", optional: true,
          title: "Сборка трассы в Tiled", playLabel: "Смотреть скринкаст сборки",
          caption: "Сборка трассы и проверка ассетов в Tiled", w: 1280, h: 720 }
      ] },
      { heading: "Как это выглядит в игре", blocks: [
        { slideLabel: "Скриншоты игры", slides: [
          { src: RACERS + "ui-map.webp", w: 1360, h: 650, label: "Карта мира", detail: "Изометрическая карта региона с уровнями, звёздами и наградами за заезд." },
          { src: RACERS + "ui-boss-card.webp", w: 1360, h: 650, label: "Карточка босса", detail: "Превью босса «Снежный Орёл» с описанием способностей перед стартом." },
          { src: RACERS + "ui-players.webp", w: 1360, h: 650, label: "Игроки", detail: "Экран ожидания и подготовки: заезд до четырёх участников." },
          { src: RACERS + "ui-boss-race.webp", w: 1360, h: 650, label: "Заезд", detail: "Гонка с боссом: ввод ответа с цифровой панелью на ходу." },
          { src: RACERS + "ui-results.webp", w: 1360, h: 650, label: "Финиш", detail: "Итоги заезда: место, монеты и яйца." }
        ] },
        { video: RACERS + "gameplay.mp4", poster: RACERS + "gameplay-poster.webp",
          title: "Фрагмент игрового процесса", playLabel: "Смотреть фрагмент геймплея",
          caption: "Фрагмент геймплея · 20 сек. Задания во время заезда и смена лидера.", w: 640, h: 360 }
      ] }
    ]
  }
];

// Store gallery previews in images/gallery/thumb and full images in images/gallery/full.
// Use the full image dimensions below. The title is optional.
const GALLERY = [
  { thumb: "images/gallery/thumb/01.jpg", img: "images/gallery/full/01.jpg", w: 2329, h: 2400, title: "" },
  { thumb: "images/gallery/thumb/02.jpg", img: "images/gallery/full/02.jpg", w: 2400, h: 1609, title: "" },
  { thumb: "images/gallery/thumb/03.jpg", img: "images/gallery/full/03.jpg", w: 2400, h: 1279, title: "" },
  { thumb: "images/gallery/thumb/04.jpg", img: "images/gallery/full/04.jpg", w: 1811, h: 2400, title: "" },
  { thumb: "images/gallery/thumb/05.jpg", img: "images/gallery/full/05.jpg", w: 2287, h: 1174, title: "" },
  { thumb: "images/gallery/thumb/06.jpg", img: "images/gallery/full/06.jpg", w: 2015, h: 2400, title: "" },
  { thumb: "images/gallery/thumb/07.jpg", img: "images/gallery/full/07.jpg", w: 1623, h: 2400, title: "" },
  { thumb: "images/gallery/thumb/08.jpg", img: "images/gallery/full/08.jpg", w: 1280, h: 720, title: "" },
  { thumb: "images/gallery/thumb/09.jpg", img: "images/gallery/full/09.jpg", w: 1280, h: 822, title: "" },
  { thumb: "images/gallery/thumb/10.jpg", img: "images/gallery/full/10.jpg", w: 1280, h: 807, title: "" },
  { thumb: "images/gallery/thumb/11.jpg", img: "images/gallery/full/11.jpg", w: 1668, h: 2037, title: "" },
  { thumb: "images/gallery/thumb/12.jpg", img: "images/gallery/full/12.jpg", w: 1385, h: 2400, title: "" },
  { thumb: "images/gallery/thumb/13.jpg", img: "images/gallery/full/13.jpg", w: 1280, h: 730, title: "" },
  { thumb: "images/gallery/thumb/14.jpg", img: "images/gallery/full/14.jpg", w: 1692, h: 2400, title: "" },
  { thumb: "images/gallery/thumb/15.jpg", img: "images/gallery/full/15.jpg", w: 1346, h: 1346, title: "" },
  { thumb: "images/gallery/thumb/16.jpg", img: "images/gallery/full/16.jpg", w: 768, h: 1075, title: "" },
  { thumb: "images/gallery/thumb/17.jpg", img: "images/gallery/full/17.jpg", w: 768, h: 1075, title: "" },
  { thumb: "images/gallery/thumb/18.jpg", img: "images/gallery/full/18.jpg", w: 1692, h: 2400, title: "" },
  { thumb: "images/gallery/thumb/19.jpg", img: "images/gallery/full/19.jpg", w: 1704, h: 2400, title: "" },
  { thumb: "images/gallery/thumb/20.jpg", img: "images/gallery/full/20.jpg", w: 768, h: 1075, title: "" },
  { thumb: "images/gallery/thumb/21.jpg", img: "images/gallery/full/21.jpg", w: 768, h: 1075, title: "" },
  { thumb: "images/gallery/thumb/22.jpg", img: "images/gallery/full/22.jpg", w: 768, h: 1075, title: "" },
  { thumb: "images/gallery/thumb/23.jpg", img: "images/gallery/full/23.jpg", w: 1685, h: 2400, title: "" },
  { thumb: "images/gallery/thumb/24.jpg", img: "images/gallery/full/24.jpg", w: 1800, h: 2400, title: "" },
  { thumb: "images/gallery/thumb/25.jpg", img: "images/gallery/full/25.jpg", w: 2400, h: 2400, title: "" },
  { thumb: "images/gallery/thumb/26.jpg", img: "images/gallery/full/26.jpg", w: 2400, h: 1600, title: "" },
  { thumb: "images/gallery/thumb/27.jpg", img: "images/gallery/full/27.jpg", w: 2000, h: 2000, title: "" }
];
/* ====== RENDER THE SITE ====== */

const $ = s => document.querySelector(s);
const page = document.body.dataset.page;
const ph = () => "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#f2f2f2"/></svg>');
const img = (src, alt = "", fallback = ph()) => `<img src="${src}" alt="${alt}" loading="lazy" onerror="this.onerror=null;this.src='${fallback}'">`;

const nav = [
  ["index.html", "about", "about"],
  ["projects.html", "projects", "projects"],
  ["gallery.html", "gallery", "gallery"]
];
$("#top").innerHTML = `
  <div class="identity">
    <a class="name" href="index.html">${SITE.name} / ${SITE.alias}</a>
    <div class="contacts">${SITE.contacts.map(c =>
      `<a href="${c.href}">${c.label}</a>`
    ).join("")}</div>
  </div>
  <a class="telegram-link" href="${SITE.telegram}" target="_blank" rel="noopener noreferrer" aria-label="telegram">
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="12" fill="currentColor"/>
      <path fill="white" d="M5 11.5 18.4 6.3c.6-.2.9.2.7.9l-2.3 10.7c-.1.6-.5.8-1 .5l-3.5-2.6-1.7 1.6c-.2.2-.3.3-.6.3l.3-3.5 6.3-5.7c.2-.2-.1-.3-.4-.1l-7.8 4.9-3.4-1.1c-.7-.2-.7-.5 0-.7Z"/>
    </svg>
  </a>`;

$("#nav").innerHTML = nav.map(([href, label, key]) =>
  `<a href="${href}"${key === page || (page === "project" && key === "projects") ? ' aria-current="page"' : ""}>${label}</a>`
).join("");

const main = $("#main");
const projectCards = () => `<div class="grid">${PROJECTS.map(p =>
  `<a class="card" data-project="${p.id}" href="project.html?id=${p.id}">
    ${img(p.cover)}
    <strong>${p.title}</strong>
  </a>`).join("")}</div>`;

function projectBlock(block, projectTitle) {
  if (block.heading) {
    return `<section class="project-section"${block.optional ? " data-optional-section hidden" : ""}><h2>${block.heading}</h2>${block.blocks.map(item => projectBlock(item, projectTitle)).join("")}</section>`;
  }
  if (block.columns) {
    const optional = block.columns.every(item => item.optional);
    return `<div class="project-figures${block.storyboard ? " rc-storyboard" : ""}"${optional ? " data-optional-section hidden" : ""}>${block.columns.map(item => projectBlock(item, projectTitle)).join("")}</div>`;
  }
  if (block.screenshots) {
    return `<section class="project-section" data-game-screenshots="${block.screenshots.join(",")}" hidden>
      <h2>Скриншоты из игры</h2>
    </section>`;
  }
  if (block.slides) {
    return `<section class="project-slideshow" aria-label="${block.slideLabel || "Слайдшоу компонентов"}" data-slideshow>
      ${block.slides.length > 1 ? `<div class="project-slideshow-options" role="group" aria-label="Выбор набора">
        ${block.slides.map((slide, index) => `<button type="button" data-slide-index="${index}" aria-pressed="${index === 0}">${slide.label}</button>`).join("")}
      </div>` : ""}
      ${block.slides.map((slide, index) => `<figure data-slide${index ? " hidden" : ""}>
        <img ${index ? "data-src" : "src"}="${slide.src || HEROES_ASSETS + "components/" + slide.file + ".svg"}"
             width="${slide.w}" height="${slide.h}" alt="${slide.label}" decoding="async">
        ${slide.detail ? `<figcaption>${slide.detail}</figcaption>` : ""}
      </figure>`).join("")}
      ${block.slides.length > 1 ? `<div class="project-slideshow-navigation" role="group" aria-label="Навигация по слайдам">
        <button type="button" data-slide-step="-1" aria-label="Предыдущий слайд">←</button>
        <span data-slide-status role="status">1 из ${block.slides.length} · ${block.slides[0].label}</span>
        <button type="button" data-slide-step="1" aria-label="Следующий слайд">→</button>
      </div>` : ""}
    </section>`;
  }
  if (block.racersSteps) {
    return `<dl class="rc-story">
      ${block.racersSteps.map(([label, text]) => `<div><dt>${label}</dt><dd>${text}</dd></div>`).join("")}
    </dl>`;
  }
  if (block.racersGuide) {
    return `<div class="rc-guide">
      <figure class="rc-guide-example">
        <div class="rc-guide-tile">
          <img src="${RACERS}sprites/cat-basic-left-down.webp" width="514" height="514" loading="lazy"
               alt="Котик-Молния на схеме изометрического тайла">
        </div>
        <figcaption><strong>248 × 124 px</strong> · размер тайла</figcaption>
      </figure>
      <div class="rc-guide-copy">
        <p>Я собрала для команды короткий гайд, по которому можно рисовать новые машины и скины в том же масштабе и стиле.</p>
        <dl>
          <dt>Масштаб</dt>
          <dd>Машинка вписывается в ширину тайла. Размер карты — 7740 × 3830 px.</dd>
          <dt>Ракурс и контур</dt>
          <dd>Изометрический угол — 26,57°. Толщина линии на мордочке — 3 pt.</dd>
          <dt>Скины</dt>
          <dd>Изменения исходного символа в Illustrator обновляют его копии в разных ракурсах.</dd>
        </dl>
      </div>
    </div>`;
  }
  if (block.mapStudy) {
    const [photo, diagram] = block.mapStudy;
    return `<div class="project-map-study">
      <div class="project-map-study-photo">${projectBlock(photo, projectTitle)}</div>
      <div class="project-map-study-diagram">${projectBlock(diagram, projectTitle)}</div>
    </div>`;
  }
  if (block.scratch) return SCRATCH_SECTIONS[block.scratch]();
  if (block.interactive) return `<div class="${block.interactive}" data-${block.interactive}></div>`;
  if (block.video && block.autoplay) {
    return `<figure class="project-video project-click-video project-video-intro">
      <video src="${block.video}" poster="${block.poster}" width="${block.w}" height="${block.h}"
             aria-label="${block.title}" autoplay muted loop playsinline controls></video>
    </figure>`;
  }
  if (block.video && block.playLabel) {
    return `<figure class="project-video project-click-video"${block.optional ? ` data-optional-video="${block.video}" hidden` : ""}>
      <button type="button" class="project-video-preview${block.poster ? "" : " project-video-placeholder"}"
              data-video-src="${block.video}"${block.poster ? "" : ` style="aspect-ratio: ${block.w} / ${block.h}"`}>
        ${block.poster ? `<img src="${block.poster}" alt="" loading="${block.eager ? "eager" : "lazy"}"${block.eager ? ' fetchpriority="high"' : ""}>` : ""}
        <span class="project-video-label"><span aria-hidden="true">▶</span> ${block.playLabel}</span>
      </button>
      <video width="${block.w}" height="${block.h}" aria-label="${block.title}"${block.poster ? ` poster="${block.poster}"` : ""} controls playsinline hidden></video>
      <p class="project-video-error" role="status" hidden>Видео не загрузилось. Попробуйте запустить его ещё раз.</p>
      ${block.caption ? `<figcaption>${block.caption}</figcaption>` : ""}
    </figure>`;
  }
  if (block.video) {
    const source = block.optional ? `data-src="${block.video}"` : `src="${block.video}"`;
    return `<figure class="project-video"${block.optional ? " hidden" : ""}>
      <video ${source}${block.poster ? ` poster="${block.poster}"` : ""} aria-label="${block.title}"
             width="1280" height="800" preload="${block.optional ? "metadata" : "none"}" controls playsinline></video>
      ${block.caption ? `<figcaption>${block.caption}</figcaption>` : ""}
    </figure>`;
  }
  if (block.img && block.optional) {
    return `<figure hidden><img data-optional-image="${block.img}" alt="${block.alt || projectTitle}"></figure>`;
  }
  if (block.img) {
    const image = img(block.img, block.alt || block.caption || projectTitle, block.fallback);
    const media = block.w && block.h
      ? image.replace("<img", `<img width="${block.w}" height="${block.h}"`)
      : image;
    const display = block.full
      ? `<a class="project-full-image" href="${block.full}" aria-label="view the full map">${media}</a>`
      : media;
    return `<figure>${display}${block.caption ? `<figcaption>${block.caption}</figcaption>` : ""}</figure>`;
  }
  return `<p>${block.text}</p>`;
}

if (page === "about") {
  document.title = SITE.name + " — " + SITE.alias;
  const featured = GALLERY[SITE.about.featured];
  main.innerHTML = `<section class="about">
    <div>
      <h1>${SITE.about.role}</h1>
      <p>${SITE.about.text}</p>
    </div>
    <a class="featured-art" href="gallery.html?work=${SITE.about.featured + 1}" aria-label="view artwork in the gallery">
      <img src="${featured.img}" width="${featured.w}" height="${featured.h}" fetchpriority="high"
           alt="${featured.title || "blue lizard with orange accents on a black background"}">
    </a>
  </section>`;
}

if (page === "projects") {
  document.title = "projects — " + SITE.name;
  main.innerHTML = `<h1 class="visually-hidden">projects</h1>${projectCards()}`;
}

if (page === "project") {
  const p = PROJECTS.find(x => x.id === new URLSearchParams(location.search).get("id")) || PROJECTS[0];
  const scratch = p.id === "scratch-programming";
  document.body.dataset.project = p.id;
  if (p.lang === "ru") {
    document.documentElement.lang = p.lang;
    $("#nav").setAttribute("aria-label", "Основная навигация");
    $("#top .name").textContent = "Александра Щедрова / shuni";
    $("#top .contacts a").textContent = "Написать мне";
    const labels = ["Обо мне", "Проекты", "Галерея"];
    $("#nav").querySelectorAll("a").forEach((link, index) => { link.textContent = labels[index]; });
    document.querySelector(".telegram-link").setAttribute("aria-label", "Телеграм");
  }
  document.title = p.title + " — " + SITE.name;
  main.innerHTML = `<article class="project">
      <h1 class="${scratch ? "visually-hidden" : "page-title"}">${p.title}</h1>
      ${[p.year, p.role].filter(Boolean).length ? `<p class="meta">${[p.year, p.role].filter(Boolean).join(", ")}</p>` : ""}
      <p class="${scratch ? "visually-hidden" : "lead"}">${p.intro}</p>
      ${p.blocks.map(b => projectBlock(b, p.title)).join("")}
      <a class="back" href="projects.html">&lt; ${p.lang === "ru" ? "Все проекты" : "all projects"}</a>
  </article>`;
  if (window.initBakery) document.querySelectorAll("[data-bakery]").forEach(window.initBakery);
  if (window.initWardrobe) document.querySelectorAll("[data-wardrobe]").forEach(window.initWardrobe);
  if (window.initRacers) document.querySelectorAll("[data-racers]").forEach(window.initRacers);
  main.addEventListener("click", event => {
    const button = event.target.closest("[data-video-src]");
    if (!button) return;
    const figure = button.closest("figure");
    const video = figure.querySelector("video");
    const error = figure.querySelector(".project-video-error");
    error.hidden = true;
    video.addEventListener("error", () => {
      video.hidden = true;
      video.removeAttribute("src");
      button.hidden = false;
      error.hidden = false;
      button.focus();
    }, { once: true });
    video.src = button.dataset.videoSrc;
    video.hidden = false;
    button.hidden = true;
    video.focus();
    video.play().catch(() => { /* Native controls remain available when playback is blocked. */ });
  });
  function initProjectSlideshow(slideshow) {
    const slides = slideshow.querySelectorAll("[data-slide]");
    const choices = slideshow.querySelectorAll("[data-slide-index]");
    if (slides.length < 2) return;
    const status = slideshow.querySelector("[data-slide-status]");
    let current = 0;
    slideshow.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button) return;
      const { slideIndex, slideStep } = button.dataset;
      const next = slideIndex !== undefined
        ? Number(slideIndex)
        : (current + Number(slideStep) + slides.length) % slides.length;
      if (next === current) return;
      slides[current].hidden = true;
      choices[current].setAttribute("aria-pressed", "false");
      current = next;
      const image = slides[current].querySelector("img[data-src]");
      if (image) {
        image.src = image.dataset.src;
        image.removeAttribute("data-src");
      }
      slides[current].hidden = false;
      choices[current].setAttribute("aria-pressed", "true");
      status.textContent = `${current + 1} из ${slides.length} · ${choices[current].textContent}`;
    });
  }
  main.querySelectorAll("[data-slideshow]").forEach(initProjectSlideshow);
  main.querySelectorAll("[data-game-screenshots]").forEach(async container => {
    const files = container.dataset.gameScreenshots.split(",");
    const results = await Promise.all(files.map((file, index) => new Promise(resolve => {
      const image = new Image();
      const src = HEROES_ASSETS + file + ".webp";
      image.onload = () => resolve({
        src, label: `Кадр ${index + 1}`, w: image.naturalWidth, h: image.naturalHeight
      });
      image.onerror = () => resolve(null);
      image.src = src;
    })));
    const slides = results.filter(Boolean);
    if (!slides.length) return;
    container.insertAdjacentHTML("beforeend", projectBlock({ slides, slideLabel: "Игровые скриншоты" }, p.title));
    container.hidden = false;
    initProjectSlideshow(container.lastElementChild);
  });
  main.querySelectorAll("[data-optional-image]").forEach(image => {
    image.addEventListener("load", () => {
      image.closest("figure").hidden = false;
      image.closest("[data-optional-section]")?.removeAttribute("hidden");
    }, { once: true });
    image.src = image.dataset.optionalImage;
  });
  main.querySelectorAll("[data-optional-video]").forEach(async figure => {
    try {
      const response = await fetch(figure.dataset.optionalVideo, { method: "HEAD" });
      if (response.ok && response.headers.get("Content-Type")?.startsWith("video/")) {
        figure.hidden = false;
      }
    } catch {
      // Недоступный ролик остаётся скрыт.
    }
  });
  main.querySelectorAll("video[data-src]").forEach(video => {
    video.addEventListener("loadedmetadata", () => { video.parentElement.hidden = false; }, { once: true });
    video.src = video.dataset.src;
  });
}

if (page === "gallery") {
  document.title = "gallery — " + SITE.name;
  main.innerHTML = `<h1 class="visually-hidden">gallery</h1><div class="gallery-grid">${GALLERY.map((g, i) =>
      `<figure><button type="button" data-i="${i}" aria-label="open artwork ${i + 1}">${img(g.thumb, g.title).replace("<img", `<img width="${g.w}" height="${g.h}"`)}</button></figure>`).join("")}</div>`;
  const lb = $("#lb");
  lb.innerHTML = `<button type="button" data-close aria-label="close">×</button>
  <img class="lb-art" alt="">
  <div class="lb-controls">
    <button type="button" data-prev aria-label="previous artwork">&lt;</button>
    <p class="lb-count" aria-live="polite"></p>
    <button type="button" data-next aria-label="next artwork">&gt;</button>
  </div>`;
  const lbImg = $(".lb-art");
  const cap = $(".lb-count");
  let cur = 0;

  function show(i) {
    cur = (i + GALLERY.length) % GALLERY.length;
    const g = GALLERY[cur];
    lb.style.setProperty("--art-native-width", `${g.w}px`);
    lb.style.setProperty("--art-aspect", g.w / g.h);
    lbImg.width = g.w;
    lbImg.height = g.h;
    lbImg.alt = g.title || `artwork ${cur + 1}`;
    lbImg.onerror = () => {
      lbImg.onerror = null;
      lb.style.setProperty("--art-native-width", "800px");
      lb.style.setProperty("--art-aspect", 800 / 600);
      lbImg.src = ph();
    };
    lbImg.src = g.img;
    cap.textContent = g.title || `${cur + 1} / ${GALLERY.length}`;
  }

  function openWork(i) {
    show(i);
    lb.showModal();
  }

  main.addEventListener("click", e => {
    const button = e.target.closest("[data-i]");
    if (button) openWork(Number(button.dataset.i));
  });
  $("[data-close]").addEventListener("click", () => lb.close());
  $("[data-prev]").addEventListener("click", () => show(cur - 1));
  $("[data-next]").addEventListener("click", () => show(cur + 1));
  lb.addEventListener("click", e => { if (e.target === lb || e.target === lbImg) lb.close(); });
  lb.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") show(cur + 1);
    if (e.key === "ArrowLeft") show(cur - 1);
  });

  const requested = Number(new URLSearchParams(location.search).get("work"));
  if (Number.isInteger(requested) && requested > 0 && requested <= GALLERY.length) {
    openWork(requested - 1);
  }
}

document.body.insertAdjacentHTML("beforeend", `
  <div class="star-field">
    <div class="star-drift">
      <button class="floating-star" type="button" aria-label="catch the floating star">
        <img src="assets/star.webp" alt="" width="480" height="480" draggable="false">
      </button>
    </div>
  </div>`);

const driftingStar = $(".star-drift");
const star = $(".floating-star");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

async function dropStar() {
  if (driftingStar.classList.contains("falling")) return;
  driftingStar.classList.add("falling");
  star.setAttribute("aria-disabled", "true");

  const distance = Math.max(0, innerHeight - star.getBoundingClientRect().bottom - 12);
  const bounce = Math.min(24, distance * .15);
  const frames = reducedMotion.matches ? [{ opacity: 1 }, { opacity: 0 }] : [
    { transform: "none", offset: 0, easing: "cubic-bezier(.5,.04,.86,.52)" },
    { transform: `translateY(${distance}px) rotate(56deg)`, offset: .59, easing: "ease-out" },
    { transform: `translateY(${distance - bounce}px) rotate(72deg)`, offset: .72, easing: "ease-in" },
    { transform: `translateY(${distance}px) rotate(84deg)`, opacity: 1, offset: .83 },
    { transform: `translateY(${distance}px) rotate(84deg)`, opacity: 0, offset: 1 }
  ];

  try {
    await star.animate(frames, { duration: reducedMotion.matches ? 200 : 1150, fill: "backwards" }).finished;
  } finally {
    driftingStar.classList.remove("falling");
    star.removeAttribute("aria-disabled");
    star.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320 });
  }
}

star.addEventListener("pointerdown", event => {
  if (event.pointerType !== "mouse" || !event.isPrimary || event.button !== 0) return;
  event.preventDefault();
  dropStar();
});
star.addEventListener("click", dropStar);
