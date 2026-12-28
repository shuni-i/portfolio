/* Математические гонки — оригинальные циклы персонажей. */
(function () {
  const tr = siteLocale.text;
  const ASSETS = "images/projects/math-racers/";
  const CHARACTERS = [
    { prefix: "cat", name: tr("Котик-Молния", "Lightning Cat"), animation: "round-cat", bio: tr("Любит короткие пути и точные повороты.", "Loves shortcuts and tight turns.") },
    { prefix: "bunny", name: tr("Кролик-Квики", "Quick Bunny"), animation: "round-bunny", bio: tr("Резко стартует и первым замечает свободную полосу.", "Gets off the line fast and spots an open lane first.") },
    { prefix: "monkey", name: tr("Мартышка-Рейсер", "Racer Monkey"), animation: "round-monkey", bio: tr("Ищет самый неожиданный маршрут до финиша.", "Looks for the most unexpected route to the finish.") },
    { prefix: "croco", name: tr("Крокодил-Турбо", "Turbo Croc"), animation: "round-croco", bio: tr("Спокойно держит курс, даже когда остальные спешат.", "Stays on course even when everyone else is rushing.") },
    { prefix: "eagle-boss", name: tr("Босс-Орёл", "Eagle Boss"), animation: "round-eagle", bio: tr("Снежный соперник, который видит трассу на несколько поворотов вперёд.", "A snowy rival who can see several turns ahead.") }
  ];
  const thumbFor = character => `${ASSETS}sprites/${character.prefix}-basic-left-down.webp`;

  function initRacers(root) {
    let current = 0;
    let playing = !matchMedia("(prefers-reduced-motion: reduce)").matches;

    root.innerHTML = `
      <div class="rc-window-title">${tr("Просмотр анимаций", "Animation Viewer")}</div>
      <div class="rc-window-body">
        <div class="rc-chars" role="group" aria-label="${tr("Выбор персонажа", "Choose a Character")}">
          ${CHARACTERS.map((character, index) => `<button type="button" class="rc-char-btn" data-char="${index}">
            <img src="${thumbFor(character)}" alt="" width="42" height="42" loading="lazy">
            <span>${character.name}</span>
          </button>`).join("")}
        </div>
        <figure class="rc-stage-card">
          <div class="rc-stage"><img class="rc-hero-img" alt=""></div>
          <figcaption class="rc-caption">
            <div class="rc-character-copy" aria-live="polite">
              <strong class="rc-character-name"></strong>
              <span class="rc-character-bio"></span>
            </div>
            <button type="button" class="rc-play" data-round-play>
              <span class="rc-play-icon" aria-hidden="true"></span><span data-play-label></span>
            </button>
          </figcaption>
          <p class="rc-media-error" role="status" hidden>${tr("Изображение не загрузилось.", "The image didn’t load.")}</p>
        </figure>
      </div>`;

    let image = root.querySelector(".rc-hero-img");
    const name = root.querySelector(".rc-character-name");
    const bio = root.querySelector(".rc-character-bio");
    const playButton = root.querySelector("[data-round-play]");
    const playLabel = playButton.querySelector("[data-play-label]");
    const choices = root.querySelectorAll("[data-char]");
    const error = root.querySelector(".rc-media-error");

    let revision = 0;
    let prefetched = false;

    async function prefetchLoops(active) {
      if (prefetched || navigator.connection?.saveData) return;
      prefetched = true;
      for (const character of CHARACTERS) {
        if (character === active) continue;
        try {
          const response = await fetch(`${ASSETS}${character.animation}.webp`, { priority: "low" });
          if (response.ok) await response.arrayBuffer();
        } catch {
          // The image can still load normally when selected.
        }
      }
    }

    function updatePlaybackControl() {
      playButton.dataset.playing = String(playing);
      playLabel.textContent = playing ? tr("Остановить", "Stop") : tr("Запустить", "Play");
      playButton.setAttribute("aria-label", playing ? tr("Остановить анимацию", "Stop animation") : tr("Запустить анимацию", "Play animation"));
    }

    async function render() {
      const character = CHARACTERS[current];
      choices.forEach((button, index) => button.setAttribute("aria-pressed", String(index === current)));
      updatePlaybackControl();
      name.textContent = character.name;
      bio.textContent = character.bio;
      const token = ++revision;
      const preview = image;
      preview.alt = character.name;
      preview.onerror = () => {
        preview.onerror = null;
        preview.src = thumbFor(character);
      };
      preview.src = `${ASSETS}${character.animation}-still.webp`;
      if (!playing) return;

      const frame = new Image();
      frame.className = "rc-hero-img";
      frame.alt = `${character.name} — ${tr("круговая анимация", "rotation animation")}`;
      frame.src = `${ASSETS}${character.animation}.webp`;
      try {
        try {
          await frame.decode();
        } catch {
          if (token !== revision) return;
          frame.src = `${ASSETS}${character.animation}.gif`;
          await frame.decode();
        }
        if (token !== revision) return;
        image.replaceWith(frame);
        image = frame;
        prefetchLoops(character);
      } catch {
        if (token !== revision) return;
        playing = false;
        updatePlaybackControl();
        error.hidden = false;
      }
    }

    root.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button) return;
      if (button === playButton) {
        playing = !playing;
      } else if (button.dataset.char !== undefined) {
        const next = Number(button.dataset.char);
        if (next === current && playing) return;
        current = next;
        playing = true;
      }
      error.hidden = true;
      render();
    });

    render();
  }

  window.initRacers = initRacers;
})();
