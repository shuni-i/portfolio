(() => {
  const root = document.querySelector(".tarot");
  if (!root) return;

  const tr = siteLocale.text;
  document.title = tr("Таро", "Tarot") + " — " + SITE.name;
  if (siteLocale.language === "en") {
    root.querySelectorAll("[data-en]").forEach(element => { element.textContent = element.dataset.en; });
    root.querySelectorAll("[data-en-label]").forEach(element => {
      element.setAttribute("aria-label", element.dataset.enLabel);
    });
  }

  const $ = selector => root.querySelector(selector);
  const { decks, moods } = window.tarotConfig;
  const moodKeys = Object.keys(moods);
  const enabled = decks.filter(deck => deck.enabled);
  const positions = [tr("Прошлое", "Past"), tr("Настоящее", "Present"), tr("Будущее", "Future")];
  const reading = $("#tarot-reading");
  const stack = $("#tarot-stack");
  const stackButton = stack.querySelector("button");
  const gallery = $("#tarot-gallery");
  const galleryButtons = $("#tarot-cards");
  const galleryToggle = $('[data-tarot-action="gallery"]');
  const lightbox = $("#tarot-lightbox");
  const status = $("#tarot-status");
  let deck, cards;
  let lastDrawn = [];
  const lastDailyCards = new Map();

  function newElement(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function cardImage(card, large = false) {
    const face = newElement("span", "tarot-face");
    if (card.file) {
      const img = newElement("img");
      img.alt = card.title;
      img.loading = large ? "eager" : "lazy";
      img.addEventListener("error", () => img.remove(), { once: true });
      img.src = card.file;
      face.append(img);
    }
    return face;
  }

  function fromDeck(config) {
    const count = Math.max(0, Math.floor(Number(config.count) || 0));
    const entries = config.cards?.length ? config.cards : Array.from({ length: count }, (_, index) => ({
      file: String(index + 1).padStart(2, "0") + "." + config.format
    }));
    const files = new Set();
    return (entries.length ? entries : moodKeys.map(mood => ({ mood })))
      .filter(card => !card.file || (!files.has(card.file) && files.add(card.file)))
      .map((card, index) => ({
        id: card.file || "demo-" + index,
        title: card.title || tr("Карта ", "Card ") + (index + 1),
        mood: Object.hasOwn(moods, card.mood) ? card.mood : moodKeys[index % moodKeys.length],
        file: card.file ? "images/projects/tarot/" + config.id + "/" + card.file : ""
      }));
  }

  function cardBack(lazy = false) {
    const back = newElement("span", "tarot-card-back");
    if (deck.back && (Number(deck.count) > 0 || deck.cards?.length)) {
      const image = newElement("img");
      image.alt = "";
      image.loading = lazy ? "lazy" : "eager";
      image.addEventListener("error", () => image.remove(), { once: true });
      image.src = "images/projects/tarot/" + deck.id + "/" + deck.back;
      back.append(image);
    }
    return back;
  }

  function selectDeck(next) {
    deck = next;
    root.dataset.tarotDeck = deck.id;
    cards = fromDeck(deck);
    lastDrawn = [];
    reading.hidden = true;
    reading.replaceChildren();
    stack.hidden = false;
    stackButton.replaceChildren(cardBack());
    $('[data-tarot-action="future"]').disabled = cards.length < 3;
    status.textContent = cards.some(card => card.file) ? "" : tr("Демо-колода", "Demo Deck");
    if (!gallery.hidden) drawGallery();
  }

  function choose(pool, count) {
    const bag = pool.slice();
    return Array.from({ length: count }, () => bag.splice(Math.floor(Math.random() * bag.length), 1)[0]);
  }

  function dailyCard() {
    const key = "portfolio.tarot.daily." + deck.id;
    let previousId = lastDailyCards.get(deck.id);
    if (previousId === undefined) {
      try {
        previousId = JSON.parse(localStorage.getItem(key))?.card;
      } catch {}
    }

    const options = cards.length > 1 ? cards.filter(card => card.id !== previousId) : cards;
    const [card] = choose(options, 1);
    lastDailyCards.set(deck.id, card.id);
    try {
      localStorage.setItem(key, JSON.stringify({ card: card.id }));
    } catch {}
    return card;
  }

  function reveal(future) {
    const selected = future ? choose(cards, 3) : [dailyCard()];
    if (future && cards.length > 3 && selected.every(card => lastDrawn.includes(card.id))) {
      selected[2] = choose(cards.filter(card => !lastDrawn.includes(card.id)), 1)[0];
    }
    if (future) lastDrawn = selected.map(card => card.id);
    const panels = selected.map((card, index) => {
      const article = newElement("article", "tarot-result");
      const heading = newElement("h3", "", future ? positions[index] : tr("Карта дня", "Card of the Day"));
      const text = newElement("p", "", moods[card.mood].text);
      article.append(heading, cardImage(card, true), text);
      return article;
    });
    stack.hidden = true;
    reading.dataset.cards = selected.length;
    reading.replaceChildren(...panels);
    reading.hidden = false;
    status.textContent = future ? tr("Расклад открыт", "Spread revealed") : tr("Карта дня открыта", "Card of the day revealed");
  }

  function drawGallery(openAll = false) {
  galleryButtons.replaceChildren(...cards.map(card => {
    const button = newElement("button");
    button.type = "button";

    function revealCard(eager) {
      button.dataset.revealed = "true";
      button.setAttribute("aria-label", tr("Увеличить: ", "Enlarge: ") + card.title);
      button.replaceChildren(cardImage(card, eager));
    }

    if (openAll) {
      revealCard(false);
    } else {
      button.setAttribute("aria-label", tr("Перевернуть карту ", "Flip card ") + card.title);
      button.append(cardBack(true));
    }

    button.addEventListener("click", () => {
      if (!button.dataset.revealed) {
        revealCard(true);
        return;
      }
      $("#tarot-detail").replaceChildren(
        cardImage(card, true),
        newElement("p", "", card.title)
      );
      lightbox.showModal();
    });

    return button;
  }));
}

$("#tarot-reveal-all").addEventListener("click", () => drawGallery(true));
  $("#tarot-decks").hidden = enabled.length < 2;
  if (!enabled.length) {
    for (const button of root.querySelectorAll("[data-tarot-action]")) button.disabled = true;
    status.textContent = tr("Колоды пока недоступны.", "The decks are currently unavailable.");
    return;
  }
  for (const item of enabled) {
    const label = newElement("label");
    const input = newElement("input");
    input.type = "radio";
    input.name = "tarot-deck";
    input.checked = item === enabled[0];
    input.addEventListener("change", () => selectDeck(item));
    label.append(input, newElement("span", "", item.name));
    $("#tarot-deck-options").append(label);
  }
  selectDeck(enabled[0]);
  root.addEventListener("click", event => {
    const action = event.target.closest("[data-tarot-action]")?.dataset.tarotAction;
    if (action === "daily") reveal(false);
    if (action === "future" && cards.length >= 3) reveal(true);
    if (action === "gallery") {
      gallery.hidden = !gallery.hidden;
      galleryToggle.setAttribute("aria-expanded", String(!gallery.hidden));
      galleryToggle.textContent = gallery.hidden ? tr("Посмотреть колоду", "View the Deck") : tr("Скрыть галерею", "Hide the Gallery");
      if (!gallery.hidden) {
        drawGallery();
        gallery.scrollIntoView({ block: "nearest" });
      }
    }
  });
  lightbox.addEventListener("click", event => { if (event.target === lightbox) lightbox.close(); });
})();
