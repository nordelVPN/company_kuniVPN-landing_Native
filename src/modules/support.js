const {t, getLanguage}=require('./i18n');
const TROUBLE_13 = {
 en: 'Sign in to your account to manage devices, reset your password, or submit a support ticket.',
 ru: 'Войдите в личный кабинет для управления устройствами, сброса пароля или отправки обращения в поддержку.',
 pl: 'Zaloguj się na swoje konto, aby zarządzać urządzeniami, zresetować hasło lub wysłać zgłoszenie do wsparcia.',
 uk: 'Увійдіть в особистий кабінет, щоб керувати пристроями, скинути пароль або надіслати звернення до підтримки.',
 lt: 'Prisijunkite prie paskyros, kad tvarkytumėte įrenginius, iš naujo nustatytumėte slaptažodį arba pateiktumėte užklausą pagalbai.',
 tr: 'Cihazları yönetmek, parolanızı sıfırlamak veya destek talebi göndermek için hesabınıza giriş yapın.',
 ro: 'Conectează-te în cont pentru a gestiona dispozitivele, a reseta parola sau a trimite un tichet de asistență.',
 de: 'Melde dich in deinem Konto an, um Geräte zu verwalten, dein Passwort zurückzusetzen oder ein Support-Ticket zu senden.',
 sk: 'Prihláste sa do účtu na správu zariadení, obnovenie hesla alebo odoslanie požiadavky na podporu.',
 hr: 'Prijavite se na svoj račun za upravljanje uređajima, ponovno postavljanje lozinke ili slanje upita podršci.',
 sr: 'Prijavite se na svoj nalog da biste upravljali uređajima, resetovali lozinku ili poslali zahtev podršci.',
 bg: 'Влезте в профила си, за да управлявате устройствата, да нулирате паролата си или да изпратите запитване до поддръжката.',
 hu: 'Jelentkezzen be fiókjába az eszközök kezeléséhez, a jelszó visszaállításához vagy támogatási jegy küldéséhez.'
};
function initSupport(){
 const input=document.querySelector('[data-search]');if(!input)return;
 const cards=[...document.querySelectorAll('[data-topic-card]')],result=document.querySelector('[data-results]'),help=document.querySelector('[data-topic-help]');let category='all',selected='';
 const answers={start:'Официальные ссылки на приложения появятся после выпуска. Сейчас загрузка недоступна.',billing:'Тарифы опубликованы в разделе «Тарифы». Валюта и часть условий пока не заданы; этот сайт не принимает платежи.',contact:'A support contact has not been published yet. Please check this section for updates.'};
 const update=()=>{const lang=(typeof getLanguage==='function'&&getLanguage())||document.documentElement.lang||'en';const term=input.value.trim().toLocaleLowerCase(lang);let count=0;
 for(const card of cards){card.hidden=!(category==='all'||card.dataset.topicCard===category)||!card.textContent.toLocaleLowerCase(lang).includes(term);if(!card.hidden)count++;}
 result.textContent=category==='all'&&!term?'':count?t('Help topics found: ')+count:t('Ничего не найдено. Попробуй другой запрос.');
 for(const chip of document.querySelectorAll('[data-topic]'))chip.setAttribute('aria-pressed',String(chip.dataset.topic===category));
 help.hidden=!selected;help.textContent=!selected?'':selected==='trouble'?(TROUBLE_13[lang]||TROUBLE_13.en):t(answers[selected]);
 };
 input.addEventListener('input',()=>{category='all';selected='';update();});
 document.querySelector('[data-search-form]').addEventListener('submit',event=>{event.preventDefault();update();});
 for(const chip of document.querySelectorAll('[data-topic]'))chip.addEventListener('click',()=>{category=chip.dataset.topic;selected='';input.value='';update();});
 for(const card of cards)card.addEventListener('click',()=>{selected=card.dataset.topicCard;update();});
 document.addEventListener('languagechange',update);update();
}
module.exports={initSupport};
