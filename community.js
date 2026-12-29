/* VICE native community. Public chat only; Firebase rules enforce all write permissions.
   No Google display names, email addresses, profile photos or tokens are rendered/logged. */
const CONFIG={
 apiKey:"AIzaSyAJpHOi8T9veca-2KcdtWTmcaAf14LWe0E",
 authDomain:"vice-launcher-auth.firebaseapp.com",
 projectId:"vice-launcher-auth",
 messagingSenderId:"79036861927",
 appId:"1:79036861927:web:951d487bd5b6327c80c142",
 databaseURL:"https://vice-launcher-auth-default-rtdb.europe-west1.firebasedatabase.app"
};
const CDN="https://www.gstatic.com/firebasejs/13.5.1/";
const ROOMS=["general","support","ideas"];
const REASONS=["spam","abuse","personal-info","other"];
const COOLDOWN_MS=3500;
const MAX_MESSAGES=80;
const MAX_REPORTS=80;
const MOUNTS=new WeakMap();
let loadPromise=null;
async function loadFirebase(){
 if(!loadPromise)loadPromise=(async()=>{
  const [a,u,d]=await Promise.all([import(CDN+"firebase-app.js"),import(CDN+"firebase-auth.js"),import(CDN+"firebase-database.js")]);
  const old=a.getApps().find(x=>x.name==="[DEFAULT]"); const app=old&&old.options.projectId===CONFIG.projectId?old:old?(a.getApps().find(x=>x.name==="vice-community")||a.initializeApp(CONFIG,"vice-community")):a.initializeApp(CONFIG);
  return {u,d,auth:u.getAuth(app),db:d.getDatabase(app)};
 })().catch(e=>{loadPromise=null;throw e;});
 return loadPromise;
}
const C={
 en:{title:"VICE Community",eyebrow:"COMMUNITY / LIVE CHAT",intro:"Join the conversation about VICE. Ask questions, discover ideas and help improve the launcher.",rooms:"Channels",general:"General",generalDesc:"Talk about VICE and share feedback.",support:"Support",supportDesc:"Ask about launcher use and troubleshooting.",ideas:"Ideas",ideasDesc:"Suggest features and improvements.",rules:"Community rules",rule1:"Keep it respectful and on topic.",rule2:"No links, contact details, passwords, personal information or unsafe downloads.",rule3:"Messages are public. Your Google name, email and photo are not displayed; the record has an opaque account ID.",rulesShort:"Public chat · no uploads, DMs, links or contact details.",guest:"Guest · read only",signed:"Signed in",admin:"Moderator",signIn:"Sign in with Google",signOut:"Sign out",standalone:"Open standalone community",load:"Connecting…",live:"Live",offline:"Offline",readError:"Could not load messages. Try again later.",empty:"No messages here yet. Start the conversation!",latest:"Up to 80 recent messages",alias:"Public nickname (optional)",aliasHint:"Your alias is shown publicly. Never use your real details.",placeholder:"Write your message…",send:"Send",guestNote:"Read the public chat or sign in with Google to post.",unverified:"A verified Google account is required to post.",publicNote:"Posts are public and can be removed by moderators.",sending:"Sending; waiting for server confirmation…",posted:"Message posted.",sendError:"Message not confirmed. Check your connection, wait, and try again.",wait:"Please wait a moment before sending again.",badAlias:"Nickname must be 2–24 letters, numbers, spaces, underscores or hyphens.",badMessage:"Message must contain 1–600 characters.",privateData:"Links, email addresses, phone numbers and contact handles are not permitted.",badCharacter:"Please remove invisible or control characters.",authLoading:"Preparing sign-in…",authPopup:"Opening Google…",authError:"Could not sign in. Try the standalone page if the popup or storage is blocked.",authUnavailable:"Sign-in is unavailable in this browser frame. Open the standalone community.",signedOut:"Signed out.",delete:"Delete",deleteConfirm:"Delete message?",deleteNow:"Delete now",cancel:"Cancel",deleted:"Message removed.",deleteError:"Could not remove the message.",report:"Report",reportTitle:"Reason for report",reasonSpam:"Spam",reasonAbuse:"Abuse",reasonPersonal:"Personal information",reasonOther:"Other",submitReport:"Submit report",reported:"Report submitted.",reportError:"Report unavailable or already submitted.",reportQueue:"Moderation reports",reportCount:"Reports",noReports:"No reports in recent channels.",outside:"Outside the latest message list",review:"Review message",reportLoadError:"Could not load moderation reports.",yourMessage:"You",close:"Close",messages:"Messages",member:"Member",back:"Back to VICE",language:"Language",privacy:"Privacy policy",terms:"Firebase provides sign-in. VICE does not handle your Google password."},
 uk:{title:"Спільнота VICE",eyebrow:"СПІЛЬНОТА / ЖИВИЙ ЧАТ",intro:"Долучайся до розмови про VICE. Запитуй, пропонуй ідеї та допомагай покращувати лаунчер.",rooms:"Канали",general:"Загальний",generalDesc:"Спілкуйся про VICE та ділися відгуками.",support:"Підтримка",supportDesc:"Запитуй про роботу лаунчера й усунення проблем.",ideas:"Ідеї",ideasDesc:"Пропонуй нові функції та покращення.",rules:"Правила спільноти",rule1:"Спілкуйся ввічливо й за темою.",rule2:"Без посилань, контактів, паролів, персональних даних та небезпечних завантажень.",rule3:"Повідомлення публічні. Ім’я, пошта й фото Google не відображаються; запис містить технічний ідентифікатор акаунта.",rulesShort:"Публічний чат · без файлів, особистих повідомлень, посилань і контактів.",guest:"Гість · лише читання",signed:"Вхід виконано",admin:"Модератор",signIn:"Увійти через Google",signOut:"Вийти",standalone:"Відкрити спільноту окремо",load:"Підключення…",live:"Наживо",offline:"Не в мережі",readError:"Не вдалося завантажити повідомлення. Спробуй пізніше.",empty:"Тут поки немає повідомлень. Почни розмову!",latest:"До 80 останніх повідомлень",alias:"Публічний нікнейм (необов’язково)",aliasHint:"Нікнейм буде публічним. Не використовуй справжні особисті дані.",placeholder:"Напиши повідомлення…",send:"Надіслати",guestNote:"Читай публічний чат або увійди через Google, щоб писати.",unverified:"Для дописів потрібен підтверджений акаунт Google.",publicNote:"Повідомлення публічні, модератори можуть їх видалити.",sending:"Надсилання; очікуємо підтвердження сервера…",posted:"Повідомлення надіслано.",sendError:"Надсилання не підтверджено. Перевір з’єднання та спробуй пізніше.",wait:"Зачекай перед наступним повідомленням.",badAlias:"Нікнейм: 2–24 літери, цифри, пробіли, підкреслення або дефіси.",badMessage:"Повідомлення має містити 1–600 символів.",privateData:"Посилання, електронні адреси, номери телефонів та контакти заборонено.",badCharacter:"Прибери невидимі або службові символи.",authLoading:"Підготовка входу…",authPopup:"Відкриваємо Google…",authError:"Не вдалося увійти. Відкрий окрему сторінку, якщо вікно або сховище заблоковано.",authUnavailable:"Вхід недоступний у цьому вбудованому вікні. Відкрий спільноту окремо.",signedOut:"Вихід виконано.",delete:"Видалити",deleteConfirm:"Видалити повідомлення?",deleteNow:"Видалити",cancel:"Скасувати",deleted:"Повідомлення видалено.",deleteError:"Не вдалося видалити повідомлення.",report:"Поскаржитися",reportTitle:"Причина скарги",reasonSpam:"Спам",reasonAbuse:"Образи",reasonPersonal:"Персональні дані",reasonOther:"Інше",submitReport:"Надіслати скаргу",reported:"Скаргу надіслано.",reportError:"Скарга недоступна або вже надіслана.",reportQueue:"Скарги для модерації",reportCount:"Скарг",noReports:"Немає свіжих скарг.",outside:"Поза списком останніх повідомлень",review:"Переглянути повідомлення",reportLoadError:"Не вдалося завантажити скарги.",yourMessage:"Ти",close:"Закрити",messages:"Повідомлення",member:"Учасник",back:"Назад до VICE",language:"Мова",privacy:"Конфіденційність",terms:"Вхід забезпечує Firebase. VICE не отримує пароль Google."},
 ru:{title:"Сообщество VICE",eyebrow:"СООБЩЕСТВО / ЖИВОЙ ЧАТ",intro:"Присоединяйся к разговору о VICE. Задавай вопросы, предлагай идеи и помогай улучшать лаунчер.",rooms:"Каналы",general:"Общий",generalDesc:"Общайся о VICE и делись отзывами.",support:"Поддержка",supportDesc:"Задавай вопросы о работе лаунчера и проблемах.",ideas:"Идеи",ideasDesc:"Предлагай новые функции и улучшения.",rules:"Правила сообщества",rule1:"Общайся вежливо и по теме.",rule2:"Без ссылок, контактов, паролей, личных данных и небезопасных загрузок.",rule3:"Сообщения публичны. Имя, почта и фото Google не отображаются; запись содержит технический идентификатор аккаунта.",rulesShort:"Публичный чат · без файлов, личных сообщений, ссылок и контактов.",guest:"Гость · только чтение",signed:"Вход выполнен",admin:"Модератор",signIn:"Войти через Google",signOut:"Выйти",standalone:"Открыть сообщество отдельно",load:"Подключение…",live:"В эфире",offline:"Нет связи",readError:"Не удалось загрузить сообщения. Попробуй позже.",empty:"Пока нет сообщений. Начни разговор!",latest:"До 80 последних сообщений",alias:"Публичный никнейм (необязательно)",aliasHint:"Никнейм будет публичным. Не используй реальные личные данные.",placeholder:"Напиши сообщение…",send:"Отправить",guestNote:"Читай публичный чат или войди через Google, чтобы писать.",unverified:"Для публикации нужен подтверждённый аккаунт Google.",publicNote:"Сообщения публичны, модераторы могут их удалять.",sending:"Отправка; ожидаем подтверждения сервера…",posted:"Сообщение отправлено.",sendError:"Отправка не подтверждена. Проверь соединение и попробуй позже.",wait:"Подожди перед следующим сообщением.",badAlias:"Никнейм: 2–24 буквы, цифры, пробелы, подчёркивания или дефисы.",badMessage:"Сообщение должно содержать 1–600 символов.",privateData:"Ссылки, электронные адреса, номера телефонов и контакты запрещены.",badCharacter:"Удали невидимые или управляющие символы.",authLoading:"Подготовка входа…",authPopup:"Открываем Google…",authError:"Не удалось войти. Открой отдельную страницу, если окно или хранилище заблокировано.",authUnavailable:"Вход недоступен во встроенном окне. Открой сообщество отдельно.",signedOut:"Выход выполнен.",delete:"Удалить",deleteConfirm:"Удалить сообщение?",deleteNow:"Удалить",cancel:"Отмена",deleted:"Сообщение удалено.",deleteError:"Не удалось удалить сообщение.",report:"Пожаловаться",reportTitle:"Причина жалобы",reasonSpam:"Спам",reasonAbuse:"Оскорбления",reasonPersonal:"Личные данные",reasonOther:"Другое",submitReport:"Отправить жалобу",reported:"Жалоба отправлена.",reportError:"Жалоба недоступна или уже отправлена.",reportQueue:"Жалобы для модерации",reportCount:"Жалоб",noReports:"Нет недавних жалоб.",outside:"За пределами последних сообщений",review:"Посмотреть сообщение",reportLoadError:"Не удалось загрузить жалобы.",yourMessage:"Ты",close:"Закрыть",messages:"Сообщения",member:"Участник",back:"Назад в VICE",language:"Язык",privacy:"Конфиденциальность",terms:"За вход отвечает Firebase. VICE не получает пароль Google."}
};
export const VICE_COMMUNITY_COPY=C;
const LANG=locale=>Object.prototype.hasOwnProperty.call(C,locale)?locale:"en";
const hasControl=s=>/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/u.test(s);
const contact=s=>/(?:https?:\/\/|ftp:\/\/|www\.|mailto:|tel:|discord\.gg|t\.me\/)|(?:[^\s@]+@[^\s@]+\.[^\s@]+)|(?:^|\s)@[\p{L}\p{N}_.-]{2,}|\b(?:[\p{L}\p{N}-]+\.)+(?:com|net|org|io|gg|me|uk|ua|ru|app|dev|info|xyz|co|edu|gov|mil|biz|tv|ly|site|online|link|to|de|pl|fr)\b|(?:^|[^\p{L}\p{N}])\+?\d[\d\s().-]{6,}\d(?:$|[^\p{L}\p{N}])/iu.test(s);
export function defaultNickname(uid){let h=2166136261;for(const ch of String(uid||"")){h=Math.imul(h^ch.codePointAt(0),16777619);}return "Member-"+(h>>>0).toString(16).slice(-4).padStart(4,"0");}
export function validateNickname(value,uid){
 const n=String(value??"").trim()||defaultNickname(uid);
 if(hasControl(n))return {error:"badCharacter"};
 if(contact(n))return {error:"privateData"};
 if(n.length<2||n.length>24||!/^[\p{L}\p{N} _-]+$/u.test(n))return {error:"badAlias"};
 return {value:n};
}
export function validateMessage(value){
 const t=String(value??"").trim();
 if(t.length<1||t.length>600)return {error:"badMessage"};
 if(hasControl(t))return {error:"badCharacter"};
 if(contact(t))return {error:"privateData"};
 return {value:t};
}
export function decodeMessage(id,v){
 if(typeof id!=="string"||!/^[-_A-Za-z0-9]{20}$/.test(id)||!v||typeof v!=="object"||Array.isArray(v))return null;
 if(typeof v.authorUid!=="string"||v.authorUid.length<1||v.authorUid.length>128||typeof v.nickname!=="string"||v.nickname.length<2||v.nickname.length>24||typeof v.text!=="string"||v.text.length<1||v.text.length>600||!Number.isFinite(v.createdAt)||v.createdAt<=0)return null;
 // Defense in depth: do not display stored links or personal/contact details even as text.
 if(hasControl(v.nickname)||hasControl(v.text)||contact(v.nickname)||contact(v.text))return null;
 return {id,authorUid:v.authorUid,nickname:v.nickname,text:v.text,createdAt:v.createdAt};
}
const STYLE="\n.vice-community{--vc-ink:#f0faff;--vc-muted:#b7cedc;--vc-border:rgba(183,230,255,.25);--vc-card:rgba(11,29,45,.82);--vc-accent:#a8e9ff;min-width:0;color:var(--vc-ink);font:15px/1.5 \"Segoe UI\",Arial,sans-serif}\n.vice-community *{box-sizing:border-box}.vice-community [hidden]{display:none!important}.vice-community .vc-wrap{display:grid;gap:16px}.vice-community .vc-top{display:flex;align-items:flex-start;justify-content:space-between;gap:18px;flex-wrap:wrap}.vice-community .vc-eyebrow{font-weight:800;letter-spacing:.15em;color:#9fe7ff;font-size:11px}.vice-community .vc-title{font-size:clamp(29px,5vw,43px);margin:6px 0;letter-spacing:-.035em;line-height:1.1;color:#e5faff}.vice-community .vc-intro{margin:7px 0 0;color:var(--vc-muted);max-width:620px}.vice-community .vc-identity{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.vice-community .vc-badge{font-size:12px;color:#d4edf8;background:#26435599;border:1px solid #97dfff55;border-radius:999px;padding:7px 12px}\n.vice-community button,.vice-community select,.vice-community .vc-link{font:inherit;border:1px solid var(--vc-border);border-radius:13px;padding:9px 13px;color:#e9f8ff;background:#16364f;text-decoration:none;cursor:pointer;transition:background .16s,transform .16s;min-height:39px;line-height:1.3}.vice-community button:disabled{opacity:.43;cursor:not-allowed;transform:none}.vice-community button:not(:disabled):hover,.vice-community .vc-link:hover{background:#245676}.vice-community button:focus-visible,.vice-community .vc-link:focus-visible,.vice-community input:focus-visible,.vice-community textarea:focus-visible,.vice-community select:focus-visible{outline:2px solid #8be0ff;outline-offset:3px}\n.vice-community .vc-primary{background:linear-gradient(125deg,#d8f7ff,#71c6ed);color:#09283b;border-color:#b5e7ff;font-weight:750}.vice-community .vc-primary:not(:disabled):hover{background:linear-gradient(125deg,#fff,#94dbf8);color:#09283b}.vice-community .vc-danger{color:#ffdadd;border-color:#ff9ca55b;background:#5e2937}.vice-community .vc-danger:not(:disabled):hover{background:#7a3443}\n.vice-community .vc-google{display:inline-flex;gap:9px;align-items:center}.vice-community .vc-google-g{font:800 18px Arial;color:#90c9ff}.vice-community .vc-mini{font-size:12px;min-height:32px;padding:6px 10px;border-radius:9px;background:#17394b}.vice-community .vc-link{display:inline-flex;align-items:center;justify-content:center;background:transparent}\n.vice-community .vc-grid{display:grid;grid-template-columns:minmax(180px,245px) minmax(0,1fr);border:1px solid var(--vc-border);border-radius:26px;background:var(--vc-card);overflow:hidden;box-shadow:0 18px 50px #0013256b,inset 0 1px 1px #ffffff0e;min-width:0}.vice-community .vc-side{min-width:0;padding:19px;border-right:1px solid var(--vc-border);background:linear-gradient(160deg,#21425a44,#08172988);display:flex;flex-direction:column;gap:15px}.vice-community .vc-side-label{color:#b7d6e9;font-size:12px;font-weight:700;letter-spacing:.09em;text-transform:uppercase}.vice-community .vc-rooms{display:grid;gap:7px;min-width:0}.vice-community .vc-room{display:flex;gap:9px;text-align:left;align-items:center;border-radius:14px;justify-content:flex-start;background:#162c3d;min-width:0;padding:11px 12px}.vice-community .vc-room[aria-pressed=true]{background:linear-gradient(135deg,#1c6789,#1d4764);border-color:#84dcff88;box-shadow:inset 0 0 0 1px #a4ddf624}.vice-community .vc-roomIcon{display:grid;place-items:center;background:#c7efff1c;min-width:26px;height:26px;border-radius:8px;font-weight:800;color:#a6e7ff}.vice-community .vc-rules{font-size:12px;color:#b8cfdf;border-top:1px solid var(--vc-border);padding-top:11px;margin-top:4px;overflow-wrap:anywhere}.vice-community .vc-rules summary{font-weight:700;cursor:pointer;color:#e1f6ff;list-style:auto;padding:0;border:0}.vice-community .vc-rules ul{margin:9px 0 0;padding-left:16px}.vice-community .vc-rules li{margin:6px 0}.vice-community .vc-side-note{font-size:12px;color:#aac9da;margin:0}\n.vice-community .vc-chat{min-width:0;display:flex;flex-direction:column;min-height:565px}.vice-community .vc-room-head{padding:17px 19px;border-bottom:1px solid var(--vc-border);display:flex;align-items:flex-start;justify-content:space-between;gap:12px}.vice-community .vc-room-head h3{margin:0 0 3px;font-size:21px;letter-spacing:-.02em;color:#eafaff}.vice-community .vc-room-head p{margin:0;color:#bcd6e7;font-size:13px}.vice-community .vc-connection{white-space:nowrap;display:inline-flex;gap:7px;align-items:center;font-size:12px;color:var(--vc-muted)}.vice-community .vc-dot{width:8px;height:8px;border-radius:50%;background:#d3b267}.vice-community .vc-connection[data-online=true] .vc-dot{background:#6ee6b0;box-shadow:0 0 8px #5ae8ae80}\n.vice-community .vc-feed{height:clamp(260px,44vh,430px);scrollbar-width:thin;scrollbar-color:#75a6bf #12293c;overscroll-behavior:contain;overflow-y:auto;min-width:0;padding:15px 18px;display:flex;flex-direction:column;gap:10px;margin:0;list-style:none}.vice-community .vc-message{display:grid;grid-template-columns:32px minmax(0,1fr);gap:10px;align-items:start;padding:12px;list-style:none;border:1px solid rgba(173,222,246,.13);background:rgba(24,54,75,.46);border-radius:15px;min-width:0}.vice-community .vc-message[data-own=true]{background:#1a4055a8;border-color:#6cc1df6b}.vice-community .vc-avatar{display:grid;place-items:center;width:32px;height:32px;border-radius:11px;background:linear-gradient(150deg,#d3f3ff,#4e9bc4);color:#092638;font-weight:800;font-size:14px}.vice-community .vc-msg-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}.vice-community .vc-nick{color:#d7f5ff;font-weight:700;overflow-wrap:anywhere}.vice-community .vc-time{font-size:11px;color:#aac4d3;white-space:nowrap}.vice-community .vc-own-tag{font-size:10px;letter-spacing:.02em;color:#a5e6ff;border:1px solid #9be8ff55;padding:2px 6px;border-radius:8px}\n.vice-community .vc-msg-text{color:#e6f1f8;margin:5px 0 0;white-space:pre-wrap;overflow-wrap:anywhere;word-break:normal;line-height:1.55}.vice-community .vc-msg-actions{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:9px}.vice-community .vc-inline{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px 0 0;padding:8px;border:1px solid var(--vc-border);border-radius:10px;color:#dceff9;font-size:12px}.vice-community .vc-empty{display:grid;place-items:center;min-height:155px;color:var(--vc-muted);font-size:14px;text-align:center;padding:20px;border:1px dashed #93c5df3a;border-radius:18px}.vice-community .vc-latest{font-size:12px;padding:6px 18px;color:#b7d4e3;margin:0}\n.vice-community .vc-composer{padding:14px 18px 18px;border-top:1px solid var(--vc-border);background:#0b1c2ba6;min-width:0}.vice-community .vc-form{display:grid;gap:8px;min-width:0}.vice-community .vc-label{color:#cce4f2;font-size:12px;font-weight:650}.vice-community .vc-field{width:100%;min-width:0;border:1px solid #91c8e25c;border-radius:12px;background:#071926de;color:#eef9ff;padding:10px 12px;font:inherit;box-shadow:inset 0 2px 12px #00132540;resize:vertical}.vice-community .vc-field:disabled{opacity:.5;cursor:not-allowed}.vice-community .vc-text{min-height:82px;max-height:190px}.vice-community .vc-composer-bottom{display:flex;gap:8px;justify-content:space-between;align-items:center;flex-wrap:wrap}.vice-community .vc-character{color:#abc7da;font-size:12px}.vice-community .vc-hint{font-size:12px;color:#b6cfdd;margin:2px 0}.vice-community .vc-notice{font-size:13px;color:#caefff;min-height:20px;overflow-wrap:anywhere;margin:2px 0 0}.vice-community .vc-notice[data-kind=error]{color:#ffb8bd}\n.vice-community .vc-reports{border:1px solid var(--vc-border);border-radius:14px;padding:13px;background:#091c2c88;max-height:260px;overflow:auto}.vice-community .vc-reports h4{font-size:13px;margin:0 0 7px;color:#f0f9ff}.vice-community .vc-report-item{border-top:1px solid #88b9d132;padding:8px 0;display:grid;gap:6px;font-size:12px;color:#d6edf8}.vice-community .vc-report-item:first-of-type{border:0}.vice-community .vc-report-meta{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.vice-community .vc-admin-note{font-size:12px;color:#bcd7e8}\n@media(max-width:700px){.vice-community .vc-grid{grid-template-columns:minmax(0,1fr);border-radius:20px}.vice-community .vc-side{border-right:0;border-bottom:1px solid var(--vc-border);padding:12px;gap:9px}.vice-community .vc-rooms{display:flex;gap:6px;overflow:auto}.vice-community .vc-room{flex:1 0 auto;padding:9px 12px;white-space:nowrap}.vice-community .vc-side-label{font-size:11px}.vice-community .vc-rules{padding-top:7px;margin-top:0}.vice-community .vc-side-note{display:none}.vice-community .vc-top{gap:12px}.vice-community .vc-identity{justify-content:flex-start}.vice-community .vc-feed{padding:12px;height:clamp(230px,40vh,390px)}.vice-community .vc-composer{padding:12px}.vice-community .vc-message{padding:9px;grid-template-columns:26px minmax(0,1fr);gap:8px}.vice-community .vc-avatar{width:26px;height:26px;font-size:12px}.vice-community .vc-room-head{padding:12px}.vice-community .vc-room-head h3{font-size:19px}.vice-community .vc-latest{padding:4px 12px}}\n@media(prefers-reduced-motion:reduce){.vice-community *{transition:none!important;scroll-behavior:auto!important}}\n";

function element(tag,cls,text){const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node;}
function button(cls,label,fn){const b=element("button",cls,label);b.type="button";if(fn)b.addEventListener("click",fn);return b;}
function link(label,url){const a=element("a","vc-link",label);a.href=url;a.target="_blank";a.rel="noopener noreferrer";return a;}
function fixedId(prefix){return prefix+"-"+Math.random().toString(36).slice(2,10);}
function localUrl(locale){return "https://paiukden-cell.github.io/VICE-Launcher/community.html?lang="+encodeURIComponent(locale);}
function validPostId(id){return typeof id==="string"&&/^[-_A-Za-z0-9]{20}$/.test(id);}
function validUid(uid){return typeof uid==="string"&&/^[A-Za-z0-9_-]{1,128}$/.test(uid);}
function verifyGoogle(user,result){return !!(user&&validUid(user.uid)&&user.emailVerified&&result&&result.signInProvider==="google.com"&&result.claims?.email_verified===true);}
function timestampText(ms,locale){try{return new Intl.DateTimeFormat(locale==="uk"?"uk-UA":locale==="ru"?"ru-RU":"en-US",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(ms));}catch{return "";}}
export function mountVICECommunity(host,locale="en"){
 if(!host||typeof host.appendChild!=="function")throw new TypeError("A community container is required.");
 const previous=MOUNTS.get(host);if(previous)previous();
 locale=LANG(locale);const t=C[locale];let disposed=false,fb=null,room="general",connected=false,roomReady=false,roomError=false,authReady=false,authPending=false,verified=false,user=null,admin=false;
 let messages=[],reports=[],reportError=false,reportLoaded=false,action=null,sendBusy=false,actionBusy=false,latestAttempt=-Infinity,cooldownTimer=0,authRevision=0,roomRevision=0,adminRevision=0;
 let stopRoom=null,stopConn=null,stopAuth=null,stopAdmin=null,stopReports=null;
 const root=element("div","vice-community"),style=element("style",null,STYLE),wrap=element("div","vc-wrap");root.append(style,wrap);host.appendChild(root);
 const top=element("div","vc-top"),intro=element("div"),identity=element("div","vc-identity");
 intro.append(element("div","vc-eyebrow",t.eyebrow),element("h2","vc-title",t.title),element("p","vc-intro",t.intro));
 const authBadge=element("span","vc-badge",t.guest);
 const signIn=button("vc-google",null,login);signIn.append(element("span","vc-google-g","G"),element("span",null,t.signIn));signIn.disabled=true;
 const signOut=button("",t.signOut,logout);signOut.hidden=true;
 const fallback=link(t.standalone,localUrl(locale));try{if(window.self===window.top&&location.pathname.endsWith("/community.html"))fallback.hidden=true;}catch{}
 identity.append(authBadge,signIn,signOut,fallback);top.append(intro,identity);wrap.appendChild(top);
 const grid=element("div","vc-grid"),side=element("div","vc-side"),rooms=element("div","vc-rooms");rooms.setAttribute("role","group");rooms.setAttribute("aria-label",t.rooms);
 side.append(element("div","vc-side-label",t.rooms),rooms);
 const roomButtons=new Map();
 const icons={general:"#",support:"?",ideas:"+"};
 for(const r of ROOMS){const b=button("vc-room",null,()=>switchRoom(r));b.append(element("span","vc-roomIcon",icons[r]),element("span",null,t[r]));b.setAttribute("aria-pressed",String(r===room));roomButtons.set(r,b);rooms.appendChild(b);}
 const rules=element("details","vc-rules"),summary=element("summary",null,t.rules),ruleList=element("ul");
 for(const k of ["rule1","rule2","rule3"])ruleList.appendChild(element("li",null,t[k]));rules.append(summary,ruleList);side.append(rules,element("p","vc-side-note",t.rulesShort));
 const reportsBox=element("section","vc-reports");reportsBox.hidden=true;reportsBox.setAttribute("aria-label",t.reportQueue);side.appendChild(reportsBox);
 const chat=element("section","vc-chat"),roomHead=element("div","vc-room-head"),roomHeading=element("div"),roomTitle=element("h3",null,t[room]),roomDesc=element("p",null,t[room+"Desc"]);
 roomHeading.append(roomTitle,roomDesc);const connection=element("span","vc-connection"),dot=element("span","vc-dot");dot.setAttribute("aria-hidden","true");const connText=element("span",null,t.load);connection.append(dot,connText);roomHead.append(roomHeading,connection);chat.appendChild(roomHead);
 const feed=element("ol","vc-feed");feed.setAttribute("aria-label",t.messages);feed.setAttribute("aria-live","off");feed.tabIndex=0;chat.append(feed,element("p","vc-latest",t.latest));
 const composer=element("div","vc-composer"),form=element("form","vc-form");form.noValidate=true;
 const aliasLabel=element("label","vc-label",t.alias);const alias=element("input","vc-field");alias.type="text";alias.id=fixedId("vice-alias");aliasLabel.htmlFor=alias.id;alias.maxLength=24;alias.autocomplete="off";alias.spellcheck=false;
 const aliasHint=element("p","vc-hint",t.aliasHint);aliasHint.id=fixedId("vice-alias-help");alias.setAttribute("aria-describedby",aliasHint.id);
 const messageInput=element("textarea","vc-field vc-text");messageInput.maxLength=600;messageInput.placeholder=t.placeholder;messageInput.setAttribute("aria-label",t.placeholder);
 const composerBottom=element("div","vc-composer-bottom"),character=element("span","vc-character","0 / 600"),post=element("button","vc-primary",t.send);post.type="submit";composerBottom.append(character,post);
 const composerHint=element("p","vc-hint",t.guestNote),notice=element("p","vc-notice");notice.setAttribute("role","status");notice.setAttribute("aria-live","polite");
 form.append(aliasLabel,alias,aliasHint,messageInput,composerBottom);composer.append(form,composerHint,notice);chat.append(composer);grid.append(side,chat);wrap.appendChild(grid);
 messageInput.addEventListener("input",()=>{character.textContent=messageInput.value.length+" / 600";updateControls();});
 form.addEventListener("submit",e=>{e.preventDefault();submitMessage();});
 function off(fn){try{if(fn)fn();}catch{}}
 function announce(key,error=false){if(disposed)return;notice.textContent=t[key]||"";notice.dataset.kind=error?"error":"info";}
 function updateControls(){
  if(disposed)return;
  const active=verified&&authReady&&connected&&!!user;
  authBadge.textContent=verified?(defaultNickname(user.uid)+" · "+(admin?t.admin:t.signed)):t.guest;
  signIn.hidden=!!user&&verified;signOut.hidden=!user;signOut.disabled=authPending;
  signIn.disabled=!authReady||authPending;
  signIn.querySelector("span:last-child").textContent=authPending?t.authPopup:t.signIn;
  alias.disabled=!active||sendBusy;messageInput.disabled=!active||sendBusy;
  alias.placeholder=user?defaultNickname(user.uid):"Member-xxxx";
  post.textContent=sendBusy?t.sending:t.send;post.disabled=!active||sendBusy||!messageInput.value.trim()||performance.now()-latestAttempt<COOLDOWN_MS;
  composerHint.textContent=!authReady?t.authUnavailable:!verified?(user?t.unverified:t.guestNote):t.publicNote;
  const online=connected&&!roomError&&roomReady;connection.dataset.online=String(online);connText.textContent=roomError?t.readError:online?t.live:fb?t.offline:t.load;
  reportsBox.hidden=!admin;
 }
 function renderMessages(scrollToEnd=false,focusAction=false){
  if(disposed)return;const near=feed.scrollHeight-feed.scrollTop-feed.clientHeight<110;const old=feed.scrollTop;feed.replaceChildren();
  if(!roomReady||roomError||messages.length===0){const k=roomError?"readError":roomReady?"empty":"load";feed.appendChild(element("li","vc-empty",t[k]));return;}
  for(const m of messages){
   const own=verified&&user?.uid===m.authorUid;const item=element("li","vc-message");item.dataset.own=String(own);item.dataset.messageId=m.id;
   // Never use Google profiles or HTML: every user-supplied value is textContent.
   let initial=Array.from(m.nickname)[0]||"M";item.appendChild(element("div","vc-avatar",initial.toUpperCase()));
   const content=element("div"),head=element("div","vc-msg-head");head.appendChild(element("span","vc-nick",m.nickname));if(own)head.appendChild(element("span","vc-own-tag",t.yourMessage));head.appendChild(element("time","vc-time",timestampText(m.createdAt,locale)));
   content.append(head,element("p","vc-msg-text",m.text));
   if(verified){
    const actions=element("div","vc-msg-actions");
    if(!own)actions.appendChild(button("vc-mini",t.report,()=>{if(actionBusy)return;action={id:m.id,type:"report",reason:"spam"};renderMessages(false,true);}));
    if(own||admin)actions.appendChild(button("vc-mini",t.delete,()=>{if(actionBusy)return;action={id:m.id,type:"delete"};renderMessages(false,true);}));
    if(admin){const rr=reports.find(x=>x.id===m.id);if(rr)actions.appendChild(element("span","vc-badge",t.reportCount+" "+rr.count));}
    if(actions.childNodes.length)content.appendChild(actions);
    if(action&&action.id===m.id){
     const box=element("div","vc-inline");box.setAttribute("role","group");
     if(action.type==="report"&&!own){
      const l=element("label",null,t.reportTitle),select=element("select");select.setAttribute("aria-label",t.reportTitle);
      for(const [r,k] of [["spam","reasonSpam"],["abuse","reasonAbuse"],["personal-info","reasonPersonal"],["other","reasonOther"]]){const option=element("option",null,t[k]);option.value=r;select.appendChild(option);}
      select.value=action.reason;select.addEventListener("change",()=>{if(action?.id===m.id)action.reason=select.value;});
      const go=button("vc-mini vc-primary",t.submitReport,()=>reportMessage(m.id,select.value));select.disabled=actionBusy;go.disabled=actionBusy;
      box.append(l,select,go,button("vc-mini",t.cancel,()=>{if(!actionBusy){action=null;renderMessages();}}));
      if(focusAction)queueMicrotask(()=>{if(!disposed&&select.isConnected)select.focus();});
     }else if(action.type==="delete"&&(own||admin)){
      const go=button("vc-mini vc-danger",t.deleteNow,()=>deleteMessage(m));go.disabled=actionBusy;
      box.append(element("span",null,t.deleteConfirm),go,button("vc-mini",t.cancel,()=>{if(!actionBusy){action=null;renderMessages();}}));
      if(focusAction)queueMicrotask(()=>{if(!disposed&&go.isConnected)go.focus();});
     }
     if(box.childNodes.length)content.appendChild(box);
    }
   }
   item.appendChild(content);feed.appendChild(item);
  }
  if(scrollToEnd||near)feed.scrollTop=feed.scrollHeight;else feed.scrollTop=old;
 }
 function renderReports(){
  if(disposed)return;reportsBox.hidden=!admin;reportsBox.replaceChildren();if(!admin)return;
  reportsBox.appendChild(element("h4",null,t.reportQueue));
  if(reportError){reportsBox.appendChild(element("p","vc-admin-note",t.reportLoadError));return;}
  if(!reportLoaded){reportsBox.appendChild(element("p","vc-admin-note",t.load));return;}
  if(!reports.length){reportsBox.appendChild(element("p","vc-admin-note",t.noReports));return;}
  const reasonLabels={"spam":t.reasonSpam,"abuse":t.reasonAbuse,"personal-info":t.reasonPersonal,"other":t.reasonOther};
  for(const r of reports){
   const block=element("div","vc-report-item"),meta=element("div","vc-report-meta");
   meta.appendChild(element("span",null,t.reportCount+" "+r.count+" · "+Object.keys(r.reasons).map(k=>reasonLabels[k]+" ("+r.reasons[k]+")").join(", ")));block.appendChild(meta);
   const m=messages.find(x=>x.id===r.id);
   if(m){block.appendChild(button("vc-mini",t.review,()=>{const entry=Array.from(feed.children).find(x=>x.dataset.messageId===r.id);if(entry)entry.scrollIntoView({block:"nearest",behavior:"auto"});}));}
   else block.appendChild(element("span","vc-admin-note",t.outside));
   // Admin may dismiss submitted reports only after an explicit confirmation.
   const dismissText=locale==="uk"?"Закрити скарги":locale==="ru"?"Закрыть жалобы":"Dismiss reports";
   const confirmText=locale==="uk"?"Підтвердити закриття":locale==="ru"?"Подтвердить закрытие":"Confirm dismissal";
   const dismiss=button("vc-mini",dismissText,()=>{const yes=button("vc-mini vc-danger",confirmText,()=>dismissReports(r.id));dismiss.replaceWith(yes);yes.focus();});block.appendChild(dismiss);
   reportsBox.appendChild(block);
  }
 }
 function subscribeReports(){
  off(stopReports);stopReports=null;reports=[];reportLoaded=false;reportError=false;
  renderReports();if(!admin||!fb)return;
  const revision=roomRevision,locationRoom=room;
  try{
   const {d,db}=fb;const q=d.query(d.ref(db,"community/reports/"+locationRoom),d.orderByKey(),d.limitToLast(MAX_REPORTS));
   stopReports=d.onValue(q,snap=>{
    if(disposed||!admin||roomRevision!==revision)return;const list=[];
    snap.forEach(postSnap=>{
     if(!validPostId(postSnap.key))return;let count=0;const reasons={};
     postSnap.forEach(reportSnap=>{const value=reportSnap.val();if(value&&REASONS.includes(value.reason)){count++;reasons[value.reason]=(reasons[value.reason]||0)+1;}});
     if(count)list.push({id:postSnap.key,count,reasons});
    });reports=list;reportLoaded=true;reportError=false;renderReports();renderMessages();
   },()=>{if(disposed||roomRevision!==revision)return;reports=[];reportLoaded=true;reportError=true;renderReports();});
  }catch{reportLoaded=true;reportError=true;renderReports();}
 }
 function subscribeRoom(){
  off(stopRoom);stopRoom=null;off(stopReports);stopReports=null;
  const revision=++roomRevision,locationRoom=room;roomReady=false;roomError=false;messages=[];action=null;
  renderMessages();updateControls();if(!fb)return;
  try{
   const {d,db}=fb;const q=d.query(d.ref(db,"community/rooms/"+locationRoom+"/messages"),d.orderByChild("createdAt"),d.limitToLast(MAX_MESSAGES));
   stopRoom=d.onValue(q,snap=>{
    if(disposed||roomRevision!==revision)return;const list=[];
    snap.forEach(s=>{const m=decodeMessage(s.key,s.val());if(m)list.push(m);});
    const first=!roomReady;messages=list;roomReady=true;roomError=false;
    if(action&&!messages.some(x=>x.id===action.id))action=null;
    renderMessages(first);renderReports();updateControls();
   },()=>{if(disposed||roomRevision!==revision)return;roomError=true;roomReady=false;messages=[];renderMessages();updateControls();});
  }catch{roomError=true;renderMessages();updateControls();}
  if(admin)subscribeReports();
 }
 function switchRoom(r){
  if(disposed||!ROOMS.includes(r)||r===room)return;room=r;action=null;
  for(const [key,b] of roomButtons)b.setAttribute("aria-pressed",String(key===r));
  roomTitle.textContent=t[r];roomDesc.textContent=t[r+"Desc"];subscribeRoom();
 }
 async function setUser(next){
  const revision=++authRevision;off(stopAdmin);stopAdmin=null;off(stopReports);stopReports=null;adminRevision++;
  if(disposed)return;const oldUid=user?.uid;user=next;verified=false;admin=false;reports=[];reportLoaded=false;reportError=false;action=null;
  if(oldUid!==next?.uid){alias.value="";messageInput.value="";character.textContent="0 / 600";}
  renderMessages();renderReports();updateControls();
  if(!next||!authReady)return;
  try{
   const result=await next.getIdTokenResult();
   if(disposed||revision!==authRevision||fb.auth.currentUser?.uid!==next.uid)return;
   verified=verifyGoogle(next,result);renderMessages();updateControls();
   if(!verified)return;
   const aRev=++adminRevision;
   stopAdmin=fb.d.onValue(fb.d.ref(fb.db,"community/admins/"+next.uid),snap=>{
    if(disposed||revision!==authRevision||aRev!==adminRevision||!verified)return;
    admin=snap.val()===true;updateControls();renderMessages();if(admin)subscribeReports();else{off(stopReports);stopReports=null;reports=[];renderReports();}
   },()=>{if(disposed||revision!==authRevision)return;admin=false;off(stopReports);stopReports=null;reports=[];renderReports();renderMessages();updateControls();});
  }catch{if(!disposed&&revision===authRevision){verified=false;admin=false;renderMessages();updateControls();}}
 }
 async function requireMember(){
  const u=fb?.auth.currentUser;if(disposed||!authReady||!verified||!u||!connected||!validUid(u.uid))throw new Error("not available");
  const result=await u.getIdTokenResult();
  if(disposed||fb.auth.currentUser?.uid!==u.uid||!verifyGoogle(u,result))throw new Error("not verified");
  return u;
 }
 async function login(){
  if(disposed||!fb||!authReady||authPending)return;authPending=true;announce("authPopup");updateControls();
  try{await fb.u.signInWithPopup(fb.auth,new fb.u.GoogleAuthProvider());if(!disposed)announce("");}
  catch{announce("authError",true);}
  finally{authPending=false;updateControls();}
 }
 async function logout(){
  if(disposed||!fb||authPending)return;authPending=true;updateControls();
  try{await fb.u.signOut(fb.auth);announce("signedOut");}catch{announce("authError",true);}finally{authPending=false;updateControls();}
 }
 async function submitMessage(){
  if(disposed||sendBusy||!verified||!connected||!user)return;
  if(performance.now()-latestAttempt<COOLDOWN_MS){announce("wait");return;}
  const nickname=validateNickname(alias.value,user.uid),text=validateMessage(messageInput.value);
  if(nickname.error){announce(nickname.error,true);alias.focus();return;}
  if(text.error){announce(text.error,true);messageInput.focus();return;}
  const roomAtSubmit=room,inputAtSubmit=messageInput.value;
  latestAttempt=performance.now();sendBusy=true;announce("sending");updateControls();clearTimeout(cooldownTimer);cooldownTimer=setTimeout(updateControls,COOLDOWN_MS+15);
  try{
   const u=await requireMember();const {d,db}=fb;
   const target=d.push(d.ref(db,"community/rooms/"+roomAtSubmit+"/messages"));
   // This awaited write, not a local optimistic event, confirms publication.
   await d.set(target,{authorUid:u.uid,nickname:nickname.value,text:text.value,createdAt:d.serverTimestamp()});
   if(disposed)return;if(messageInput.value===inputAtSubmit){messageInput.value="";character.textContent="0 / 600";}
   announce("posted");if(roomAtSubmit===room)feed.scrollTop=feed.scrollHeight;
  }catch{announce("sendError",true);}
  finally{sendBusy=false;updateControls();}
 }
 async function reportMessage(id,reason){
  if(disposed||actionBusy||!validPostId(id)||!REASONS.includes(reason)||!messages.some(x=>x.id===id)||!verified)return;
  const roomAtAction=room;actionBusy=true;renderMessages();
  try{const u=await requireMember();const {d,db}=fb;
   // Fixed reason values; the caller supplies no private narrative or file.
   await d.set(d.ref(db,"community/reports/"+roomAtAction+"/"+id+"/"+u.uid),{reason,createdAt:d.serverTimestamp()});announce("reported");action=null;
  }catch{announce("reportError",true);}
  finally{actionBusy=false;renderMessages();}
 }
 async function deleteMessage(m){
  if(disposed||actionBusy||!verified||!validPostId(m.id)||!(m.authorUid===user?.uid||admin))return;
  const roomAtAction=room;actionBusy=true;renderMessages();
  try{const u=await requireMember();if(m.authorUid!==u.uid&&!admin)throw new Error();
   await fb.d.remove(fb.d.ref(fb.db,"community/rooms/"+roomAtAction+"/messages/"+m.id));announce("deleted");action=null;
  }catch{announce("deleteError",true);}finally{actionBusy=false;renderMessages();}
 }
 async function dismissReports(id){
  if(disposed||actionBusy||!admin||!validPostId(id)||!reports.some(x=>x.id===id))return;
  const roomAtAction=room;actionBusy=true;
  try{await requireMember();if(!admin)throw new Error();await fb.d.remove(fb.d.ref(fb.db,"community/reports/"+roomAtAction+"/"+id));announce("deleted");}
  catch{announce("deleteError",true);}finally{actionBusy=false;renderReports();}
 }
 // Render guest/read-only state immediately, then connect; no popup or auth request
 // to Google without the user pressing the sign-in button.
 renderMessages();updateControls();
 (async()=>{
  try{
   fb=await loadFirebase();if(disposed)return;fb.auth.languageCode=locale;
   stopConn=fb.d.onValue(fb.d.ref(fb.db,".info/connected"),snap=>{if(disposed)return;connected=snap.val()===true;updateControls();},()=>{connected=false;updateControls();});
   subscribeRoom();
   try{await fb.u.setPersistence(fb.auth,fb.u.browserLocalPersistence);if(disposed)return;authReady=true;}
   catch{if(disposed)return;authReady=false;announce("authUnavailable",true);updateControls();return;}
   stopAuth=fb.u.onIdTokenChanged(fb.auth,setUser,()=>{authReady=false;setUser(null);announce("authUnavailable",true);});
   updateControls();
  }catch{if(disposed)return;roomError=true;authReady=false;renderMessages();announce("authUnavailable",true);updateControls();}
 })();
 const cleanup=()=>{
  if(disposed)return;disposed=true;clearTimeout(cooldownTimer);roomRevision++;authRevision++;adminRevision++;[stopRoom,stopConn,stopAuth,stopAdmin,stopReports].forEach(off);root.remove();if(MOUNTS.get(host)===cleanup)MOUNTS.delete(host);
 };
 MOUNTS.set(host,cleanup);return cleanup;
}

