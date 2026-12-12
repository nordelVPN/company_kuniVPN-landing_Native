(() => {
  const labels = {
  "en": [
    "Browser extensions",
    "Firefox Add-on (.zip)"
  ],
  "ru": [
    "Расширения для браузера",
    "Расширение для Firefox (.zip)"
  ],
  "pl": [
    "Rozszerzenia przeglądarki",
    "Dodatek do Firefoksa (.zip)"
  ],
  "uk": [
    "Розширення для браузера",
    "Розширення для Firefox (.zip)"
  ],
  "lt": [
    "Naršyklės plėtiniai",
    "„Firefox“ plėtinys (.zip)"
  ],
  "tr": [
    "Tarayıcı uzantıları",
    "Firefox eklentisi (.zip)"
  ],
  "ro": [
    "Extensii pentru browser",
    "Extensie Firefox (.zip)"
  ],
  "de": [
    "Browser-Erweiterungen",
    "Firefox-Erweiterung (.zip)"
  ],
  "sk": [
    "Rozšírenia prehliadača",
    "Doplnok pre Firefox (.zip)"
  ],
  "hr": [
    "Proširenja preglednika",
    "Dodatak za Firefox (.zip)"
  ],
  "sr": [
    "Dodaci za pregledač",
    "Dodatak za Firefox (.zip)"
  ],
  "bg": [
    "Разширения за браузър",
    "Добавка за Firefox (.zip)"
  ],
  "hu": [
    "Böngészőbővítmények",
    "Firefox-bővítmény (.zip)"
  ]
};
  const heading = document.querySelector('[data-extension-heading]');
  const firefox = document.querySelector('[data-extension-firefox]');
  if (!heading || !firefox) return;

  const render = () => {
    const language = document.documentElement.lang.toLowerCase().split(/[-_]/)[0];
    const [title, link] = Object.hasOwn(labels, language) ? labels[language] : labels.en;
    heading.textContent = title;
    firefox.textContent = link;
  };

  render();
  document.addEventListener('languagechange', render);
})();
