const siteLocale = (() => {
  const key = "portfolio.language";
  const choice = new URLSearchParams(location.search).get("lang");
  const supported = value => value === "ru" || value === "en";
  let saved;
  try {
    if (supported(choice)) localStorage.setItem(key, choice);
    saved = localStorage.getItem(key);
  } catch {}
  const language = supported(choice) ? choice
    : supported(saved) ? saved
    : navigator.language.toLowerCase().startsWith("ru") ? "ru" : "en";

  document.documentElement.lang = language;
  function urlFor(next) {
    const url = new URL(location.href);
    url.searchParams.set("lang", next);
    return url.pathname + url.search + url.hash;
  }
  return { language, urlFor, text: (ru, en) => language === "ru" ? ru : en };
})();
