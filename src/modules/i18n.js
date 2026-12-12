const dictionaries = require('../data/locales.json');
const interfaceLocales = require('../data/interface-locales.json');
const enhanceLanguageSelect = require('./language-picker');
require('./privacy-consent');
require('./social-auth');
const authMessages = {
  "en": {
    "auth.hasAccount": "Already have an account?",
    "By continuing, you agree to our": "By continuing, you agree to our",
    "I agree to the": "I agree to the",
    "and": "and"
  },
  "ru": {
    "auth.hasAccount": "Уже есть аккаунт?",
    "By continuing, you agree to our": "Продолжая, вы принимаете",
    "I agree to the": "Я принимаю",
    "and": "и"
  },
  "pl": {
    "auth.hasAccount": "Masz już konto?",
    "By continuing, you agree to our": "Kontynuując, akceptujesz",
    "I agree to the": "Akceptuję",
    "and": "oraz"
  },
  "uk": {
    "auth.hasAccount": "Уже маєте акаунт?",
    "By continuing, you agree to our": "Продовжуючи, ви погоджуєтеся з",
    "I agree to the": "Я погоджуюся з",
    "and": "та"
  },
  "lt": {
    "auth.hasAccount": "Jau turi paskyrą?",
    "By continuing, you agree to our": "Tęsdami sutinkate su",
    "I agree to the": "Sutinku su",
    "and": "ir"
  },
  "tr": {
    "auth.hasAccount": "Zaten bir hesabın var mı?",
    "By continuing, you agree to our": "Devam ederek şunları kabul edersiniz:",
    "I agree to the": "Şunları kabul ediyorum:",
    "and": "ve"
  },
  "ro": {
    "auth.hasAccount": "Ai deja un cont?",
    "By continuing, you agree to our": "Continuând, ești de acord cu",
    "I agree to the": "Sunt de acord cu",
    "and": "și"
  },
  "de": {
    "auth.hasAccount": "Hast du bereits ein Konto?",
    "By continuing, you agree to our": "Indem Sie fortfahren, stimmen Sie zu:",
    "I agree to the": "Ich stimme zu:",
    "and": "und"
  },
  "sk": {
    "auth.hasAccount": "Už máš účet?",
    "By continuing, you agree to our": "Pokračovaním súhlasíte s",
    "I agree to the": "Súhlasím s",
    "and": "a"
  },
  "hr": {
    "auth.hasAccount": "Već imaš račun?",
    "By continuing, you agree to our": "Nastavkom prihvaćate",
    "I agree to the": "Prihvaćam",
    "and": "i"
  },
  "sr": {
    "auth.hasAccount": "Već imaš nalog?",
    "By continuing, you agree to our": "Наставком прихватате",
    "I agree to the": "Прихватам",
    "and": "и"
  },
  "bg": {
    "auth.hasAccount": "Вече имаш профил?",
    "By continuing, you agree to our": "Продължавайки, приемате",
    "I agree to the": "Приемам",
    "and": "и"
  },
  "hu": {
    "auth.hasAccount": "Már van fiókod?",
    "By continuing, you agree to our": "A folytatással elfogadja a következőt:",
    "I agree to the": "Elfogadom a következőt:",
    "and": "és"
  }
};
const fallback = 'en';
const storageKey = 'kunivpn-language';
const legacyStorageKey = 'kuni-language';
const owns = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
let language = fallback;
function t(key) {
 if (owns(authMessages[language], key)) return authMessages[language][key];
 if (owns(interfaceLocales[language], key)) return interfaceLocales[language][key];
 if (owns(dictionaries[language], key)) return dictionaries[language][key];
 return owns(dictionaries[fallback], key) ? dictionaries[fallback][key] : key;
}
function translate(root = document) {
 const attributes = ['aria-label', 'placeholder', 'title', 'content'];
 const selector = ['[data-i18n]', ...attributes.map(name => '[data-i18n-' + name + ']')].join(',');
 const elements = [...root.querySelectorAll(selector)];
 if (root.matches?.(selector)) elements.unshift(root);
 for (const element of elements) {
  const key = element.getAttribute('data-i18n');
  if (key !== null) element.textContent = t(key);
  for (const attribute of attributes) {
   const attributeKey = element.getAttribute('data-i18n-' + attribute);
   if (attributeKey !== null) element.setAttribute(attribute, t(attributeKey));
  }
 }
}
function getInitialLanguage() {
 // Keep the English HTML if the loader already revealed it during a slow startup.
 if (document.documentElement.hasAttribute?.('data-page-boot-timeout')) return fallback;
 try {
  let saved = window.localStorage.getItem(storageKey);
  const legacy = window.localStorage.getItem(legacyStorageKey);
  if (legacy !== null) {
   window.localStorage.removeItem(legacyStorageKey);
   if (saved === null && owns(dictionaries, legacy)) {
    saved = legacy;
    window.localStorage.setItem(storageKey, legacy);
   }
  }
  if (saved !== null) {
   if (owns(dictionaries, saved)) return saved;
   window.localStorage.removeItem(storageKey);
   return fallback;
  }
 } catch {
  return fallback;
 }
 const candidates = Array.isArray(window.navigator?.languages) && window.navigator.languages.length
  ? window.navigator.languages
  : [window.navigator?.language];
 for (const entry of candidates) {
  const code = String(entry || '').toLowerCase().split(/[-_]/)[0];
  if (owns(dictionaries, code)) return code;
 }
 return fallback;
}

function setLanguage(value, persist = true) {
 language = owns(dictionaries, value) ? value : fallback;
 document.documentElement.lang = language;
 translate();
 for (const select of document.querySelectorAll('[data-language-select]')) select.value = language;
 if (persist) {
  try {
   window.localStorage.setItem(storageKey, language);
   window.localStorage.removeItem(legacyStorageKey);
  } catch { /* Storage may be unavailable. */ }
 }
 document.dispatchEvent(new window.CustomEvent('languagechange', { detail: { language } }));
}
function init() {
 for (const select of document.querySelectorAll('[data-language-select]')) {
  if (typeof select.replaceChildren === 'function' && typeof document.createElement === 'function') {
   select.replaceChildren();
   for (const code of Object.keys(dictionaries)) {
    const option = document.createElement('option');
    option.value = code;
    option.lang = code;
    option.textContent = code.toUpperCase();
    select.appendChild(option);
   }
  }
  enhanceLanguageSelect(select);
  select.addEventListener('change', () => setLanguage(select.value));
 }
 setLanguage(getInitialLanguage(), false);
}
module.exports = { t, translate, setLanguage, getLanguage: () => language, init };
