/* VICE support assistant — deterministic FAQ, no network requests or persistent storage. */
const copy={
en:{
 title:"VICE Assistant", badge:"Automated FAQ", disclosure:"This is an automated, limited FAQ, not a human or general-purpose AI. Messages stay in this page’s memory and are never sent or saved by the assistant. Do not enter passwords, personal data or private file paths.",
 hello:"Hi! I can answer questions about installing and using VICE Launcher. Choose a quick question or type your own.",
 label:"Type your question", placeholder:"How do I launch a game?", send:"Send", clear:"Clear chat", you:"You", bot:"VICE Assistant",
 starter:["How do I install VICE?","How do I choose a game EXE?","What about DLSS, FSR and ray tracing?","What if VICE does not start?"],
 downloads:"Open Downloads", pc:"Open PC Check",  report:"Public bug report",
 answers:{
 install:"On Windows 10/11 x64, install .NET Framework 4.8 if needed, then download and run the VICE installer from Downloads. It verifies and installs VICE; administrator access is not required. A portable EXE is also listed. Launch VICE, then choose an already-installed game. Game files and music are not included.",
 windows:"Windows 10 or 11 x64 and .NET Framework 4.8 are required for the stable Windows edition. The installer and portable EXE are available in Downloads. VICE launches games you already have legally installed.",
 linux:"The Linux x86-64 and ARM64 preview builds are listed in Downloads. Extract the matching architecture and follow the package directions; use a modern desktop browser for the local interface. Linux x64 was tested; ARM64 runtime is not yet verified.",
 mac:"macOS 13+ Intel and Apple Silicon preview packages are in Downloads. Choose the matching architecture and follow the package directions. The preview is not notarized, and runtime is unverified on a physical Mac; macOS may restrict installation. Do not bypass security warnings.",
 platform:"Windows 10/11 x64 is the stable edition. Linux x86-64 and ARM64, and macOS 13+ Intel/Apple Silicon, are previews with a local browser-based interface. Linux x64 was tested; ARM64 and macOS still need runtime verification. See Downloads for platform notes.",
 exe:"In the Windows launcher, use Select EXE to choose the executable of the game you already own and have installed. Do not select an unknown downloaded installer. Linux/macOS previews use their own local executable selection; they are not Windows emulators.",
 update:"In Windows VICE, open Home and choose Version / Update / What’s new. When a newer build is available, confirm the download; VICE verifies the package and restarts. For preview platforms, check Downloads and the release notes for the correct architecture.",
 hardware:"Open System in VICE to review CPU, GPU, memory and display, or use PC Check on this site. Graphics profiles are suggestions, not a benchmark. Actual FPS depends on hardware, drivers, game implementation and settings; VICE cannot guarantee a target.",
 graphics:"DLSS Super Resolution requires a supported GeForce RTX GPU and a game that implements it; Frame Generation is model-dependent. FSR requires a supported game and compatible hardware. Ray tracing requires supported hardware and game implementation. VICE cannot add these features to a game or generate a guaranteed FPS target. Select recommendations in VICE and configure supported options inside the game.",
 music:"Use the local music panel and add your own legally obtained audio files. The launcher can play, pause and skip your personal library. No GTA VI soundtrack or other music is included or downloaded.",
 mods:"Windows VICE can import your own legitimate mod packages into a separate library. The online catalog lists sources, not verified GTA VI PC mods. VICE does not extract or install packages into game files automatically. Follow the game/mod author’s instructions and avoid unknown executable files.",

 game:"VICE is an independent launcher, not GTA VI and not affiliated with Rockstar Games. It does not provide game files, game downloads, an emulator, or official GTA VI PC support. Use only legally installed games and check Rockstar’s official information for the game itself.",
 trouble:"For a Windows launch problem, check that Windows 10/11 x64 and .NET Framework 4.8 are present, and that you chose the executable of an installed game. For a preview, check the matching architecture and package instructions. If it still fails, you can submit a public bug report with the VICE version, OS, architecture and non-sensitive error text. Do not include private paths, passwords or game files. Reports are public; a reply is not guaranteed.",
 privacy:"This assistant is an on-page FAQ: it uses local rules only. It does not send, collect or persist your chat messages; they are discarded on page reload. The optional public bug-report link opens GitHub, where anything you choose to post is public.",
 fallback:"I did not recognize that question. Try asking about installation, Windows/Linux/macOS, updates, choosing an EXE, hardware, DLSS/FSR, music, mods. For reproducible problems, you can open a public bug report (never include private data)."
 }},
ru:{
 title:"VICE Assistant",badge:"Автоматический FAQ",disclosure:"Это ограниченный автоматический FAQ, не человек и не универсальный ИИ. Сообщения остаются в памяти этой страницы и не отправляются и не сохраняются помощником. Не вводи пароли, личные данные или приватные пути.",
 hello:"Привет! Я отвечаю на вопросы по установке и использованию VICE Launcher. Выбери быстрый вопрос или напиши свой.",
 label:"Напиши свой вопрос",placeholder:"Как запустить игру?",send:"Отправить",clear:"Очистить чат",you:"Ты",bot:"VICE Assistant",
 starter:["Как установить VICE?","Как выбрать EXE игры?","Что с DLSS, FSR и трассировкой?","Что делать, если VICE не запускается?"],
 downloads:"Открыть загрузки",pc:"Открыть проверку ПК",report:"Публичный отчёт об ошибке",
 answers:{
 install:"Для Windows 10/11 x64 при необходимости установи .NET Framework 4.8, затем скачай и запусти установщик VICE из раздела «Загрузки». Он проверяет и устанавливает VICE; права администратора не нужны. Есть и портативный EXE. В лаунчере выбери уже установленную игру. Игра и музыка не входят в комплект.",
 windows:"Для стабильной Windows-версии нужны Windows 10 или 11 x64 и .NET Framework 4.8. Установщик и портативный EXE доступны в «Загрузках». VICE запускает только уже установленные тобой легальные игры.",
 linux:"В «Загрузках» доступны предварительные сборки Linux x86-64 и ARM64. Распакуй пакет для своей архитектуры и следуй его инструкции; для локального интерфейса нужен современный браузер. Linux x64 проверен, работа ARM64 ещё не подтверждена.",
 mac:"В «Загрузках» есть предварительные сборки для macOS 13+ Intel и Apple Silicon. Выбери свою архитектуру. Сборка не нотарифицирована, запуск на физическом Mac не проверен; macOS может ограничить установку. Не обходи предупреждения безопасности.",
 platform:"Windows 10/11 x64 — стабильная версия. Linux x86-64 и ARM64, macOS 13+ Intel/Apple Silicon — предварительные сборки с локальным браузерным интерфейсом. Linux x64 проверен, ARM64 и macOS ещё требуют проверки. Подробности — в «Загрузках».",
 exe:"В Windows-версии нажми Select EXE («Выбрать EXE») и укажи исполняемый файл легально приобретённой и установленной игры. Не выбирай неизвестный скачанный установщик. Linux/macOS используют собственный выбор локального файла и не являются эмуляторами Windows.",
 update:"В Windows VICE открой главную страницу и выбери Version / Update / What’s new («Версия / Обновить / Что нового»). Если доступна новая сборка, подтверди загрузку; VICE проверит пакет и перезапустится. Для предварительных платформ смотри раздел «Загрузки» и примечания к релизу.",
 hardware:"Открой System («Система») в лаунчере или PC Check («Проверка ПК») на сайте, чтобы посмотреть процессор, видеокарту и память. Профили графики — рекомендации, не бенчмарк. FPS зависит от оборудования, драйверов, самой игры и настроек; VICE не гарантирует конкретный FPS.",
 graphics:"DLSS Super Resolution требует совместимую GeForce RTX и поддержку игрой; Frame Generation зависит от модели. FSR требует совместимой видеокарты и поддержки в игре. Трассировка лучей зависит от оборудования и реализации в игре. VICE не добавляет эти функции в игру и не гарантирует FPS. Настраивай поддерживаемые параметры внутри игры.",
 music:"В музыкальной панели добавь свои легально полученные аудиофайлы. Лаунчер умеет воспроизводить, ставить на паузу и переключать треки твоей библиотеки. Саундтрек GTA VI и другая музыка не включены и не скачиваются.",
 mods:"В Windows VICE можно импортировать собственные легально полученные мод-пакеты в отдельную библиотеку. Онлайн-каталог содержит источники, а не проверенные моды GTA VI для ПК. VICE не распаковывает и не устанавливает моды в игру автоматически. Следуй инструкциям авторов игры и мода, избегай неизвестных EXE.",

 game:"VICE — независимый лаунчер, не GTA VI и не продукт Rockstar Games. Он не предоставляет файлы или загрузку игры, эмулятор и официальную поддержку GTA VI на ПК. Используй только легально установленные игры; информацию о самой игре смотри у Rockstar.",
 trouble:"Если Windows-версия не запускается, проверь Windows 10/11 x64, .NET Framework 4.8 и правильный EXE установленной игры. Для бета-версии проверь архитектуру и инструкцию пакета. Если ошибка сохраняется, можно публично сообщить версию VICE, ОС, архитектуру и обезличенный текст ошибки. Не публикуй приватные пути, пароли или файлы игры. Ответ не гарантирован.",
 privacy:"Это FAQ на странице, работающий только по локальным правилам. Он не отправляет, не собирает и не сохраняет сообщения; при перезагрузке они исчезают. Публичный отчёт об ошибке открывает GitHub, где опубликованные тобой данные будут общедоступны.",
 fallback:"Не удалось распознать вопрос. Попробуй спросить об установке, Windows/Linux/macOS, обновлении, выборе EXE, оборудовании, DLSS/FSR, музыке, модах. При воспроизводимой ошибке можно создать публичный отчёт, не указывая личные данные."
 }},
uk:{
 title:"VICE Assistant",badge:"Автоматичний FAQ",disclosure:"Це обмежений автоматичний FAQ, а не людина чи універсальний ШІ. Повідомлення залишаються в пам’яті цієї сторінки й не надсилаються та не зберігаються помічником. Не вводь паролі, особисті дані чи приватні шляхи.",
 hello:"Привіт! Я відповідаю на запитання про встановлення та використання VICE Launcher. Обери швидке запитання або напиши своє.",
 label:"Напиши своє запитання",placeholder:"Як запустити гру?",send:"Надіслати",clear:"Очистити чат",you:"Ти",bot:"VICE Assistant",
 starter:["Як встановити VICE?","Як вибрати EXE гри?","Що з DLSS, FSR і трасуванням?","Що робити, якщо VICE не запускається?"],
 downloads:"Відкрити завантаження",pc:"Відкрити перевірку ПК",report:"Публічний звіт про помилку",
 answers:{
 install:"Для Windows 10/11 x64 за потреби встанови .NET Framework 4.8, потім завантаж і запусти інсталятор VICE з розділу «Завантаження». Він перевіряє та встановлює VICE; права адміністратора не потрібні. Є також портативний EXE. У лаунчері обери вже встановлену гру. Гра й музика не входять до комплекту.",
 windows:"Для стабільної Windows-версії потрібні Windows 10 або 11 x64 та .NET Framework 4.8. Інсталятор і портативний EXE доступні в «Завантаженнях». VICE запускає лише вже легально встановлені ігри.",
 linux:"У «Завантаженнях» доступні попередні збірки Linux x86-64 та ARM64. Розпакуй пакет для своєї архітектури й дотримуйся його інструкцій; для локального інтерфейсу потрібен сучасний браузер. Linux x64 перевірено, роботу ARM64 ще не підтверджено.",
 mac:"У «Завантаженнях» є попередні збірки для macOS 13+ Intel та Apple Silicon. Обери свою архітектуру. Збірку не нотаризовано, запуск на фізичному Mac не перевірено; macOS може обмежити встановлення. Не обходь попередження безпеки.",
 platform:"Windows 10/11 x64 — стабільна версія. Linux x86-64 і ARM64, macOS 13+ Intel/Apple Silicon — попередні збірки з локальним браузерним інтерфейсом. Linux x64 перевірено, ARM64 і macOS ще потребують перевірки. Докладніше — у «Завантаженнях».",
 exe:"У Windows-версії натисни Select EXE («Вибрати EXE») та вкажи виконуваний файл легально придбаної й встановленої гри. Не вибирай невідомий завантажений інсталятор. Linux/macOS мають власний вибір локального файлу й не є емуляторами Windows.",
 update:"У Windows VICE відкрий головну сторінку та обери Version / Update / What’s new («Версія / Оновити / Що нового»). Якщо є нова збірка, підтвердь завантаження; VICE перевірить пакет і перезапуститься. Для попередніх платформ дивись «Завантаження» та примітки до релізу.",
 hardware:"Відкрий System («Система») в лаунчері або PC Check («Перевірка ПК») на сайті, щоб переглянути процесор, відеокарту та пам’ять. Профілі графіки — рекомендації, не бенчмарк. FPS залежить від обладнання, драйверів, гри та налаштувань; VICE не гарантує конкретний FPS.",
 graphics:"DLSS Super Resolution потребує сумісну GeForce RTX та підтримку грою; Frame Generation залежить від моделі. FSR потребує сумісної відеокарти й підтримки у грі. Трасування променів залежить від обладнання та реалізації у грі. VICE не додає цих функцій до гри й не гарантує FPS. Налаштовуй підтримувані параметри у самій грі.",
 music:"У музичній панелі додай власні легально отримані аудіофайли. Лаунчер може відтворювати, ставити на паузу й перемикати треки твоєї бібліотеки. Саундтрек GTA VI та інша музика не входять до комплекту й не завантажуються.",
 mods:"У Windows VICE можна імпортувати власні легально отримані мод-пакети до окремої бібліотеки. Онлайн-каталог містить джерела, а не перевірені моди GTA VI для ПК. VICE не розпаковує й не встановлює моди в гру автоматично. Дотримуйся інструкцій авторів гри та мода, уникай невідомих EXE.",

 game:"VICE — незалежний лаунчер, а не GTA VI та не продукт Rockstar Games. Він не надає файли або завантаження гри, емулятор чи офіційну підтримку GTA VI на ПК. Використовуй лише легально встановлені ігри; інформацію про саму гру дивись у Rockstar.",
 trouble:"Якщо Windows-версія не запускається, перевір Windows 10/11 x64, .NET Framework 4.8 і правильний EXE встановленої гри. Для попередньої збірки перевір архітектуру та інструкцію пакета. Якщо помилка зберігається, можна публічно повідомити версію VICE, ОС, архітектуру й знеособлений текст помилки. Не публікуй приватні шляхи, паролі або файли гри. Відповідь не гарантована.",
 privacy:"Це FAQ на сторінці, який працює лише за локальними правилами. Він не надсилає, не збирає та не зберігає повідомлення; після перезавантаження вони зникають. Публічний звіт про помилку відкриває GitHub, де опубліковані тобою відомості будуть загальнодоступні.",
 fallback:"Не вдалося розпізнати запитання. Спробуй спитати про встановлення, Windows/Linux/macOS, оновлення, вибір EXE, обладнання, DLSS/FSR, музику, моди. Для відтворюваної помилки можна створити публічний звіт без особистих даних."
 }}
};
function langFor(value, fallback="en"){
 const t=String(value).toLowerCase();
 if(!/[а-яіїєґё]/iu.test(t)) return /\b(?:how|what|where|why|can|does|is|do|not|install|download|choose|update|error|music|game|please|help)\b/i.test(t) ? "en" : (copy[fallback]?fallback:"en");
 if(/[іїєґ]/i.test(t)||/як |що |завантаж|встанов|оновлен|помилк|вибрат|(^|[^а-я])гру|працю|сумісн|допомож|порад/.test(t))return "uk";
 if(/[ыэъё]/i.test(t)||/как |что |скача|установ|обнов|ошибк|выбрат|игру|работа|совмест|помог/.test(t))return "ru";
 return fallback==="uk"?"uk":"ru";
}
const intents=[
 ["privacy", /privacy|private|data|messages|storage|collect|persist|парол|личн.*данн|особист.*дан|конфиденц|приватн|зберіга|сохраня|повідомлен|сообщен/i],
 ["graphics", /dlss|fsr|ray\s*trac|frame\s*gen|rtx|трассир|трасув|промен|луч[её]й/i],
 ["trouble", /crash|error|not\s+(start|launch|open|work)|won.t\s+(start|launch|open|work)|fail|stuck|bug|не\s*(запуска|открыва|работа|працю|відкрива|старт)|помилк|ошибк|вылет|завис|зависан|збій/i],
 ["update", /updat|what.s\s*new|обнов|онов|що\s*нового|что\s*нового|latest\s+version|нов[а-яіїє]*\s+верси|нов[а-яіїє]*\s+версі/i],
 ["music", /music|audio|soundtrack|playlist|song|музик|музык|плейлист|плейліст|трек|саундтрек|аудіо|аудио|альбом/i],
 ["mods", /\bmods?\b|modpack|мод[а-яіїє]*|модифікац|модификац/i],

 ["game", /(?:download|get|install|include|bundled|free|pirate|torrent|скача|завантаж|установ|встанов|включен|комплект|безкоштов|бесплат|торрент).{0,25}(?:gta\s*(?:vi|6)|grand\s*theft|игр|гру|game)|(?:gta\s*(?:vi|6)|game|игр|гра).{0,20}(?:included|bundled|free|download|комплект|безплат|бесплат|безкоштов|скача|завантаж)|rockstar|(?:official|офіційн|официальн).{0,25}(?:gta|grand\s*theft|rockstar|рокстар)/i],
 ["exe", /\.exe|\bexe\b|executable|select\s+game|choose\s+game|выб[еир][а-я]*\s+игр|виб[еиі][а-яіїє]*\s+гр|исполняем|виконуван|файл.*игр|файл.*гри/i],
 ["hardware", /pc\s*check|benchmark|fps|hardware|gpu|cpu|vram|memory|graphics\s+profile|system requirements|перевірк|проверк|системн.*треб|вимог|монітор|монитор|видеокарт|відеокарт|процессор|процесор|оператив|фпс|фпс|заліз|желез|підход|потян|потяг/i],
 ["platform", /platform|cross.platform|compatible\s+os|operating\s+system|платформ|операційні|операционн/i],
 ["mac", /mac\s*os|macbook|apple\s*silicon|\bmac\b|макбук|мак.?ос/i],
 ["linux", /linux|ubuntu|debian|fedora|л[иі]нукс/i],
 ["windows", /windows|\bwin\s*(?:10|11)\b|виндовс|віндовс|\.net/i],
 ["install", /install|download|setup|where\s*get|скача|установ|загруз|завантаж|встанов|інстал|инстал|постав/i],
 ["game", /\bgta\b|what\s+is\s+vice|что\s+такое\s+vice|що\s+таке\s+vice/i]
];
function answerQuestion(question, fallback="en"){
 const lang=langFor(question,fallback);
 const key=(intents.find(([,re])=>re.test(String(question).slice(0,500)))||["fallback"])[0];
 return {lang,key,text:copy[lang].answers[key]};
}
const actionByKey={install:["downloads"],windows:["downloads"],linux:["downloads"],mac:["downloads"],platform:["downloads"],update:["downloads"],hardware:["pc"],graphics:["pc"],trouble:["report"],fallback:["report"]};
const memory=[];
const css=`\n.vice-assistant .va-mode-nav{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 18px}.vice-assistant .va-mode-nav button{font-size:.92rem;min-height:40px}.vice-assistant .va-mode-nav button[aria-pressed="true"]{background:linear-gradient(140deg,#d5f8ff,#72c6f4);color:#08273b;font-weight:800;border-color:#b6efff}.vice-assistant [hidden]{display:none!important}.vice-assistant .va-fix h4{font-size:1rem;color:#ecfaff;margin:12px 0}.vice-assistant .va-fix-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.vice-assistant .va-fix-grid button{min-height:45px}.vice-assistant .va-fix-actions{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0}.vice-assistant .va-fix-step{font-size:1rem;line-height:1.6;background:#04132191;border:1px solid #a4dbef2b;border-radius:18px;padding:16px;margin:14px 0}.vice-assistant .va-fix-status{font-size:.9rem;color:#d5f8ff;line-height:1.5}.vice-assistant .va-fix-progress{width:100%;height:7px;accent-color:#72c6f4}.vice-assistant .va-fix-grid button,.vice-assistant .va-fix-actions button{min-width:0;max-width:100%;white-space:normal;line-height:1.35}@media(max-width:460px){.vice-assistant .va-fix-grid{grid-template-columns:minmax(0,1fr)}.vice-assistant .va-fix-actions button{width:100%}.vice-assistant .va-mode-nav button.va-question{width:auto;flex:1 1 110px}}\n
.vice-assistant{position:relative;isolation:isolate;min-width:0;margin:24px 0 0;max-width:820px;padding:clamp(14px,3vw,24px);border:1px solid var(--rim,#9fe2f45c);border-radius:28px;color:var(--text,#effaff);background:linear-gradient(140deg,rgba(88,142,178,.21),rgba(14,30,47,.58) 46%,rgba(75,131,161,.17)),rgba(7,19,32,.78);box-shadow:inset 0 1px 1px #c8f0ff60,0 14px 40px #0006;backdrop-filter:blur(14px) saturate(125%);overflow:hidden}
.vice-assistant .va-header{display:flex;align-items:center;gap:12px;justify-content:space-between;flex-wrap:wrap}
.vice-assistant .va-heading{display:flex;align-items:center;gap:10px;min-width:0}
.vice-assistant .va-icon{display:grid;place-items:center;flex:0 0 42px;width:42px;height:42px;border-radius:13px;background:linear-gradient(140deg,#d5f8ff,#72c6f4);color:#08253b;font-weight:900;font-style:italic;box-shadow:0 5px 18px #59b2eb33}
.vice-assistant h3{font-size:1.25rem;margin:0;line-height:1.2;overflow-wrap:anywhere}
.vice-assistant .va-badge{font-size:.75rem;border:1px solid #afe8fa55;border-radius:99px;background:#16476077;color:#d9f5ff;padding:5px 10px}
.vice-assistant .va-disclosure{font-size:.86rem;color:var(--muted,#c8dfed);margin:14px 0;max-width:72ch}
.vice-assistant .va-log{height:clamp(220px,44vh,420px);min-width:0;overflow:auto;overscroll-behavior:contain;background:#04132191;border:1px solid #a4dbef2b;border-radius:18px;padding:12px;display:flex;flex-direction:column;gap:12px;scrollbar-color:#66a0bc #10273a}
.vice-assistant .va-message{min-width:0;max-width:94%;align-self:flex-start;border-radius:16px 16px 16px 5px;padding:10px 13px;line-height:1.47;font-size:.95rem;background:rgba(26,62,83,.83);border:1px solid #a6dcef32;white-space:pre-wrap;overflow-wrap:anywhere}
.vice-assistant .va-message.va-user{align-self:flex-end;background:rgba(168,224,245,.94);color:#08273b;border:1px solid #c8f3ff;border-radius:16px 16px 5px 16px}
.vice-assistant .va-speaker{display:block;font-size:.72rem;font-weight:700;line-height:1.1;opacity:.88;margin-bottom:5px}
.vice-assistant .va-links{display:flex;gap:7px;flex-wrap:wrap;margin-top:10px}
.vice-assistant .va-links a{font-size:.82rem;color:#d6f7ff;background:#0a2b44;border:1px solid #a6dcef55;border-radius:99px;text-decoration:none;padding:6px 10px}
.vice-assistant .va-starters{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}
.vice-assistant button.va-question{font-size:.82rem;text-align:left;white-space:normal;line-height:1.35;padding:7px 10px;color:#ecfaff;background:#16354fb0;border:1px solid #b2edff40;max-width:100%}
.vice-assistant .va-form{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:end}
.vice-assistant .va-input-wrap{min-width:0}
.vice-assistant .va-input-wrap label{display:block;margin-bottom:5px;font-size:.84rem;color:var(--muted,#c8dfed);font-weight:600}
.vice-assistant input{font:inherit;color:#effaff;background:#071727;display:block;width:100%;min-width:0;padding:12px 14px;border-radius:16px;border:1px solid #ace8fa69;box-sizing:border-box;outline:none;min-height:44px}
.vice-assistant button.va-send{min-height:44px;border-radius:16px;padding:10px 16px;background:linear-gradient(135deg,var(--accent,#b8edfa),var(--accent2,#8cc8e8));color:#08273b;font-weight:800;border:1px solid #d6faff69;white-space:nowrap}
.vice-assistant .va-clear{font-size:.81rem;min-height:34px;padding:6px 10px;margin-top:10px;background:transparent}
.vice-assistant input:focus-visible,.vice-assistant button:focus-visible,.vice-assistant a:focus-visible,.vice-assistant .va-log:focus-visible{outline:3px solid #abefff;outline-offset:3px}
@media(max-width:460px){.vice-assistant{border-radius:20px;padding:12px}.vice-assistant .va-form{grid-template-columns:minmax(0,1fr)}.vice-assistant button.va-send{width:100%}.vice-assistant .va-message{max-width:98%;font-size:.91rem}.vice-assistant .va-log{padding:9px;height:min(340px,45vh)}.vice-assistant .va-starters{gap:5px}.vice-assistant .va-question{width:100%}}
@media(prefers-reduced-motion:reduce){.vice-assistant *{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
`;
function el(tag, klass, text){
 const n=document.createElement(tag); if(klass)n.className=klass;if(text!==undefined)n.textContent=text;return n;
}
function pageLang(){return copy[document.documentElement.lang]?document.documentElement.lang:"en";}
function ensureStyle(){
 if(document.getElementById("vice-assistant-style"))return;
 const style=el("style");style.id="vice-assistant-style";style.textContent=css;document.head.append(style);
}
/* Guided Fix Assistant: local checks only, no access to PC files or credentials. */
const fixCopy={"en":{"title":"Fix Assistant","faq":"VICE Assistant","guide":"Guided troubleshooter","desc":"Choose the symptom and try safe checks, one at a time. This guide cannot access or repair your PC, game files or Windows settings.","select":"What isn’t working?","back":"Choose another issue","next":"Still not working","done":"Solved","success":"Great. Your problem is resolved. No changes were made by this assistant.","end":"If the problem continues, report the launcher version, OS, symptom, and checks you tried. Remove private paths, account details and credentials from error text.","report":"Public bug report","community":"Community support","downloads":"Downloads","pc":"PC Check","account":"Account","topics":[["Launcher won’t open",["Confirm Windows 10/11 x64 and .NET Framework 4.8. On Linux/macOS, choose the correct preview architecture; do not use the Windows EXE.","Close any already-open VICE windows, then reopen VICE from your normal installation. Check available storage and restart Windows if convenient.","Use only a package from the VICE Downloads page. If Windows or security software warns you, verify the package checksum and source; never disable protection to force a launch."]],["Launcher crashes or freezes",["Note whether VICE crashes before Home loads, when changing tabs, or after starting a game. Close the game separately if it is still running.","Restart VICE. Try the same action once with local music paused and without starting a game; this can isolate launcher rendering or audio issues.","If the issue began after updating, use the built-in rollback to a trusted previous version if available. Keep your configuration and game files."]],["Game EXE not selected / found",["Choose Find game on VICE Home. Automatic search may not cover every installation directory.","If it cannot find the game, use the official game store or publisher client to open the installed game folder, then choose Select EXE in VICE and select its legitimate executable.","Start the installed game once through its own official client to confirm it works. VICE does not provide games, bypass DRM, or emulate console games."]],["Update or rollback failed",["Check your internet connection and free space. On Windows, use Home → Update. Wait for verification before the launcher restarts.","If a download or checksum fails, cancel and retry later; do not skip verification. Use Downloads to restore the official installer if VICE is unusable.","If a recent update caused the issue and rollback is offered, select a trusted previous build. Back up your preferences first."]],["Music won’t play",["Open the local music panel and select a legally obtained audio file from your own library. Make sure it is still in its original location.","Press Play, check the launcher’s volume if offered, then check Windows Volume Mixer and the selected output device.","Test a different audio file known to play in your normal media player. Music is not supplied by VICE."]],["Low FPS or graphics settings",["Open System or PC Check to review actual hardware. Check that your drivers are current through the GPU manufacturer and that your monitor uses its intended refresh rate.","Start with a lower resolution and moderate textures/shadows in the game itself. Save changes and test one setting at a time; DLSS/FSR/XeSS and ray tracing require the game and GPU to support them.","VICE profiles are recommendations, not guaranteed FPS. F10 preferences may require in-game support or restart. Actual FPS is shown only when a supported telemetry source is available; missing FPS is not a zero result."]],["Keyboard, mouse or F10",["Check that keyboard and mouse work in Windows and that the game is the focused window. Set native bindings through the game's settings.","F10 opens VICE’s separate panel while a launcher-started process is focused, where supported. Exclusive fullscreen or another app using F10 may prevent this; try the game's borderless window mode.","Controller-only games may not support keyboard/mouse. VICE cannot add bindings to a game that lacks native support or bypass anti-cheat."]],["Google login / launcher pairing",["Open Account on the VICE website, or sign in directly in the launcher. Use a verified Google account; allow the sign-in popup only from the VICE site.","For launcher pairing, compare the six-character code in the browser with the one in the launcher before confirming. If expired, cancel and start a new pairing.","If an embedded Google Sites window blocks sign-in, open the standalone Account page in a normal browser tab. Confirm your connection, then retry. Never share the pairing code, password or credentials."]],["Community chat",["Open VICE Community. Visitors can read public messages; posting requires a verified Google sign-in.","Select General, Support, or Ideas, and make sure the connection status is online. Do not include contact information, links or private data.","If the embedded chat cannot sign in, open the standalone Community page. Use Report on abusive posts or Delete for your own."]]],"links":[["downloads"],["downloads"],[],["downloads"],[],["pc"],[],["account"],["community"]]},"ru":{"title":"Fix Assistant","faq":"VICE Assistant","guide":"Пошаговая диагностика","desc":"Выбери проблему и выполни безопасные проверки по очереди. Помощник не может сам открывать или исправлять файлы ПК, игры и настройки Windows.","select":"Что не работает?","back":"Выбрать другую проблему","next":"Проблема осталась","done":"Исправлено","success":"Отлично, проблема решена. Помощник сам ничего не менял.","end":"Если проблема осталась, сообщи версию лаунчера, ОС, симптом и выполненные проверки. Удали из текста ошибки личные пути и данные аккаунта.","report":"Публичный отчёт об ошибке","community":"Поддержка сообщества","downloads":"Загрузки","pc":"Проверка ПК","account":"Аккаунт","topics":[["Лаунчер не открывается",["Проверь Windows 10/11 x64 и .NET Framework 4.8. На Linux/macOS выбери нужную архитектуру предварительной сборки, а не Windows EXE.","Закрой уже открытые окна VICE, затем запусти установленный VICE снова. Проверь свободное место и при необходимости перезагрузи Windows.","Используй только пакет со страницы загрузок VICE. При предупреждении Windows или антивируса проверь контрольную сумму и источник; не отключай защиту для запуска."]],["Лаунчер вылетает или зависает",["Определи, где VICE зависает: до главной страницы, при смене вкладки либо после запуска игры. Если игра ещё работает, закрой её отдельно.","Перезапусти VICE. Повтори действие один раз с выключенной локальной музыкой и без запуска игры, чтобы отделить ошибки интерфейса и звука.","Если проблема появилась после обновления, используй встроенный откат до проверенной версии, если он доступен. Не удаляй свои настройки и файлы игр."]],["EXE игры не найден",["Нажми Find game («Найти игру») на главной. Поиск не всегда охватывает все папки установки.","Если поиск ничего не нашёл, открой папку легально установленной игры через официальный клиент магазина или издателя, затем выбери её EXE через Select EXE в VICE.","Проверь, что игра запускается через её официальный клиент. VICE не предоставляет игры, обход DRM или эмуляцию консолей."]],["Ошибка обновления или отката",["Проверь интернет и свободное место. В Windows выбери Home → Update и дождись проверки пакета перед перезапуском.","Если ошибка загрузки или контрольной суммы повторяется, отменяй обновление и повтори позже. Не пропускай проверку. При необходимости скачай официальный установщик из «Загрузок».","Если проблема началась после обновления и функция отката доступна, выбери проверенную предыдущую версию. Сначала сохрани свои настройки."]],["Музыка не играет",["Открой музыкальную панель и выбери легально полученный локальный аудиофайл. Убедись, что он не перемещён и не удалён.","Нажми Play, проверь громкость в лаунчере, если доступна, затем микшер Windows и устройство вывода звука.","Попробуй другой аудиофайл, который работает в медиаплеере. VICE не поставляется с музыкальными треками."]],["Низкий FPS или графика",["Открой System или PC Check и проверь оборудование. Обновляй драйверы только через производителя GPU, проверь частоту экрана.","Уменьши разрешение, качество текстур и теней в самой игре. Проверяй по одной настройке; DLSS/FSR/XeSS и трассировка требуют поддержки игрой и GPU.","Профили VICE — рекомендации, а не гарантия FPS. Настройки F10 могут требовать поддержки игры или перезапуска. Реальный FPS доступен только при наличии поддерживаемой телеметрии; отсутствие FPS не означает ноль."]],["Клавиатура, мышь или F10",["Проверь клавиатуру и мышь в Windows и убедись, что окно игры активно. Назначай штатные клавиши в самой игре.","F10 открывает отдельную панель VICE при активной запущенной через лаунчер игре, если поддерживается. В эксклюзивном полноэкранном режиме или при конфликте F10 попробуй безрамочный режим игры.","Если игра поддерживает только контроллер, VICE не добавит ей нативное управление мышью и клавиатурой и не обходит античит."]],["Вход Google / привязка лаунчера",["Открой аккаунт на сайте VICE или вход в самом лаунчере. Используй подтверждённый Google-аккаунт; разрешай окно входа только с сайта VICE.","При привязке сравни шесть символов кода в браузере и лаунчере, затем подтверди. Если время истекло, отмени и начни заново.","При блокировке входа во встроенном Google Sites открой отдельную страницу аккаунта в обычной вкладке браузера. Проверь интернет и повтори. Никому не передавай код, пароль или данные входа."]],["Чат сообщества",["Открой сообщество VICE. Гости читают публичные сообщения; для отправки нужен подтверждённый вход Google.","Выбери General, Support или Ideas, убедись, что статус подключения онлайн. Не публикуй контакты, ссылки или личные данные.","Если вход во встроенном чате не работает, открой отдельную страницу сообщества. Жалуйся на нарушения через Report, удаляй свои сообщения через Delete."]]]},"uk":{"title":"Fix Assistant","faq":"VICE Assistant","guide":"Покрокова діагностика","desc":"Обери проблему й виконай безпечні перевірки по черзі. Помічник не може сам відкривати або виправляти файли ПК, гри чи налаштування Windows.","select":"Що не працює?","back":"Обрати іншу проблему","next":"Проблема залишилася","done":"Виправлено","success":"Чудово, проблему вирішено. Помічник сам не вносив змін.","end":"Якщо проблема залишилася, повідом версію лаунчера, ОС, симптом та виконані перевірки. Прибери з тексту помилки особисті шляхи й дані облікового запису.","report":"Публічний звіт про помилку","community":"Підтримка спільноти","downloads":"Завантаження","pc":"Перевірка ПК","account":"Обліковий запис","topics":[["Лаунчер не відкривається",["Перевір Windows 10/11 x64 та .NET Framework 4.8. На Linux/macOS обери потрібну архітектуру попередньої збірки, а не Windows EXE.","Закрий вже відкриті вікна VICE та знову запусти встановлений VICE. Перевір вільне місце й за потреби перезавантаж Windows.","Використовуй лише пакет зі сторінки завантажень VICE. Якщо Windows або антивірус попереджає, перевір контрольну суму й джерело; не вимикай захист для запуску."]],["Лаунчер вилітає або зависає",["Визнач, коли VICE зависає: до головної сторінки, під час перемикання вкладок чи після запуску гри. Якщо гра ще працює, закрий її окремо.","Перезапусти VICE. Повтори дію один раз із вимкненою локальною музикою й без запуску гри, щоб відокремити проблеми інтерфейсу й звуку.","Якщо проблема почалася після оновлення, скористайся вбудованим відкатом до перевіреної версії, якщо він доступний. Не видаляй свої налаштування та файли ігор."]],["EXE гри не знайдено",["Натисни Find game («Знайти гру») на головній. Пошук не завжди охоплює всі папки встановлення.","Якщо пошук нічого не знайшов, відкрий папку легально встановленої гри через офіційний клієнт магазину чи видавця, потім обери її EXE через Select EXE у VICE.","Перевір, чи гра запускається через офіційний клієнт. VICE не надає ігор, обходу DRM чи емуляції консолей."]],["Помилка оновлення або відкату",["Перевір інтернет і вільне місце. У Windows обери Home → Update та дочекайся перевірки пакета перед перезапуском.","Якщо завантаження або перевірка контрольної суми не вдалися, скасуй та повтори пізніше. Не пропускай перевірку. За потреби завантаж офіційний інсталятор із «Завантаження».","Якщо проблема почалася після оновлення й відкат доступний, обери перевірену попередню версію. Спочатку збережи налаштування."]],["Музика не грає",["Відкрий музичну панель і обери легально отриманий локальний аудіофайл. Переконайся, що його не переміщено чи видалено.","Натисни Play, перевір гучність у лаунчері, якщо доступна, потім мікшер Windows та пристрій відтворення.","Спробуй інший аудіофайл, який працює у медіаплеєрі. VICE не містить музичних треків."]],["Низький FPS або графіка",["Відкрий System чи PC Check і перевір обладнання. Оновлюй драйвери від виробника GPU та перевір частоту екрана.","Зменш роздільність, якість текстур і тіней у самій грі. Перевіряй по одному параметру; DLSS/FSR/XeSS та трасування потребують підтримки грою й GPU.","Профілі VICE — рекомендації, а не гарантія FPS. Параметри F10 можуть потребувати підтримки гри або перезапуску. Справжній FPS доступний лише з підтримуваною телеметрією; відсутність показника не означає нуль."]],["Клавіатура, миша або F10",["Перевір клавіатуру й мишу у Windows і переконайся, що вікно гри активне. Призначай штатні клавіші у самій грі.","F10 відкриває окрему панель VICE, коли запущена через лаунчер гра активна, якщо це підтримується. В ексклюзивному повноекранному режимі або при конфлікті F10 спробуй безрамковий режим гри.","Якщо гра підтримує лише контролер, VICE не додасть нативне керування мишею та клавіатурою й не обходить античіт."]],["Вхід Google / прив’язка лаунчера",["Відкрий обліковий запис на сайті VICE або вхід у лаунчері. Використовуй підтверджений Google-акаунт; дозволяй вікно входу лише із сайту VICE.","Під час прив’язки порівняй шість символів коду в браузері й лаунчері, потім підтвердь. Якщо час минув, скасуй і почни знову.","Якщо вбудований Google Sites блокує вхід, відкрий окрему сторінку облікового запису в звичайній вкладці браузера. Перевір інтернет і повтори. Не передавай код, пароль чи дані входу."]],["Чат спільноти",["Відкрий спільноту VICE. Гості можуть читати публічні повідомлення; для надсилання потрібен підтверджений вхід Google.","Обери General, Support або Ideas, переконайся, що підключення онлайн. Не публікуй контакти, посилання чи особисті дані.","Якщо вхід у вбудованому чаті не працює, відкрий окрему сторінку спільноти. Скаржся на порушення через Report, видаляй свої повідомлення через Delete."]]]}};
const fixLinks=[["downloads"],["downloads"],[],["downloads"],[],["pc"],[],["account"],["community"]];
let assistantMode="faq";
function createFixPanel(language){
 const c=fixCopy[language]||fixCopy.en;
 const panel=el("div","va-fix");
 const title=el("h3","",c.guide),description=el("p","va-disclosure",c.desc),body=el("div","va-fix-body");
 const status=el("p","va-fix-status");status.setAttribute("role","status");status.setAttribute("aria-live","polite");
 let topic=-1,step=0,finished="";
 const mkButton=(name,fn,primary=false)=>{const b=el("button",primary?"va-send":"va-question",name);b.type="button";b.addEventListener("click",fn);return b;};
 const linkFor=key=>{const a=el("a","",c[key]); const targets={downloads:"?tab=1",pc:"?tab=5",account:"./account.html?lang="+language,community:"./community.html?lang="+language,report:"https://github.com/paiukden-cell/VICE-Launcher/issues/new"};a.href=targets[key];if(key==="account"||key==="community"||key==="report"){a.target="_blank";a.rel="noopener noreferrer"}return a;};
 const links=keys=>{const nav=el("div","va-links");keys.forEach(key=>nav.append(linkFor(key)));return nav;};
 function draw(){
  body.replaceChildren();status.textContent="";
  if(topic<0){const prompt=el("h4","",c.select),grid=el("div","va-fix-grid");c.topics.forEach(([name],i)=>grid.append(mkButton(name,()=>{topic=i;step=0;finished="";draw()})));body.append(prompt,grid);return;}
  const [name,steps]=c.topics[topic];body.append(el("h4","",name));
  const actions=el("div","va-fix-actions");
  const back=()=>{topic=-1;step=0;finished="";draw()};
  if(finished){status.textContent=finished==="resolved"?c.success:c.end;
   if(finished==="unresolved")body.append(links(["community","report"]));
   actions.append(mkButton(c.back,back,true));body.append(actions);return;
  }
  status.textContent=(step+1)+" / "+steps.length;
  const progress=el("progress","va-fix-progress");progress.max=steps.length;progress.value=step+1;progress.setAttribute("aria-label",status.textContent);
  const detail=el("p","va-fix-step",steps[step]);body.append(progress,detail,links(fixLinks[topic]));
  actions.append(mkButton(c.done,()=>{finished="resolved";draw()},true),mkButton(c.next,()=>{if(step+1<steps.length)step++;else finished="unresolved";draw()}),mkButton(c.back,back));
  body.append(actions);
 }
 panel.append(title,description,status,body);draw();return panel;
}
function mountAssistantModes(slot,language,faq){
 const c=fixCopy[language]||fixCopy.en,nav=el("div","va-mode-nav");
 nav.setAttribute("role","group");nav.setAttribute("aria-label","Assistant");
 const fix=createFixPanel(language),b1=el("button","va-question",c.faq),b2=el("button","va-question",c.title);
 b1.type=b2.type="button";
 function choose(mode){assistantMode=mode;const isFix=mode==="fix";faq.hidden=isFix;fix.hidden=!isFix;b1.setAttribute("aria-pressed",String(!isFix));b2.setAttribute("aria-pressed",String(isFix));}
 b1.addEventListener("click",()=>choose("faq"));b2.addEventListener("click",()=>choose("fix"));nav.append(b1,b2);slot.replaceChildren(nav,faq,fix);choose(assistantMode);
}

function mount(slot){
 if(!slot||slot.dataset.viceMounted)return;
 ensureStyle();slot.dataset.viceMounted="true";slot.classList.add("vice-assistant");
 const language=pageLang(), c=copy[language];slot.setAttribute("role","region");slot.setAttribute("aria-label",c.title);
 const header=el("div","va-header"),heading=el("div","va-heading"),icon=el("span","va-icon","V");
 icon.setAttribute("aria-hidden","true");heading.append(icon,el("h3","",c.title));header.append(heading,el("span","va-badge",c.badge));
 const disclosure=el("p","va-disclosure",c.disclosure);
 const log=el("div","va-log");log.setAttribute("role","log");log.setAttribute("aria-live","polite");log.setAttribute("aria-relevant","additions");log.setAttribute("aria-label",c.title);log.tabIndex=0;
 function message(msg){
  const lang=copy[msg.lang]||c,bubble=el("div",msg.user?"va-message va-user":"va-message");bubble.lang=msg.lang||language;
  bubble.append(el("strong","va-speaker",msg.user?lang.you:lang.bot),el("div","",msg.text));
  if(!msg.user && actionByKey[msg.key]){
   const actions=el("div","va-links");
   for(const key of actionByKey[msg.key]){
    const a=el("a","",lang[key]);
    if(key==="report"){a.href="https://github.com/paiukden-cell/VICE-Launcher/issues/new";a.target="_blank";a.rel="noopener noreferrer";}
    else{const index={downloads:1,pc:5}[key];a.href="?tab="+index;a.addEventListener("click",event=>{
      const nav=document.querySelector("#nav"),button=nav?.querySelector('[data-index="'+index+'"]')||nav?.querySelectorAll("button")[index];
      if(button){event.preventDefault();button.click();}
    });}
    actions.append(a);
   }
   bubble.append(actions);
  }
  log.append(bubble);
 }
 function draw(){log.replaceChildren();message({text:c.hello,lang:language});memory.forEach(message);log.scrollTop=log.scrollHeight;}
 draw();
 const starters=el("div","va-starters");
 const form=el("form","va-form"),wrap=el("div","va-input-wrap"),label=el("label","",c.label),input=el("input");input.id="vice-assistant-input";input.type="text";input.maxLength=500;input.placeholder=c.placeholder;input.autocomplete="off";label.htmlFor=input.id;wrap.append(label,input);
 const send=el("button","va-send",c.send);send.type="submit";form.append(wrap,send);
 function ask(question){
  const q=String(question).trim().slice(0,500);if(!q)return;
  const answer=answerQuestion(q,language);
  const user={text:q,lang:answer.lang,user:true};memory.push(user,answer);
  if(memory.length>40){memory.splice(0,memory.length-40);draw();}
  else{message(user);message(answer);log.scrollTop=log.scrollHeight;}
  input.value="";input.focus({preventScroll:true});
 }
 c.starter.forEach(question=>{const button=el("button","va-question",question);button.type="button";button.addEventListener("click",()=>ask(question));starters.append(button);});
 form.addEventListener("submit",event=>{event.preventDefault();ask(input.value);});
 const clear=el("button","va-clear",c.clear);clear.type="button";clear.addEventListener("click",()=>{memory.length=0;draw();input.value="";input.focus({preventScroll:true});});
 const faq=el('div','va-faq');faq.append(header,disclosure,log,starters,form,clear);mountAssistantModes(slot,language,faq);
}
function sync(){document.querySelectorAll("[data-vice-assistant]").forEach(mount);}
function start(){
 sync();
 const content=document.getElementById("content")||document.body;
 new MutationObserver(sync).observe(content,{childList:true,subtree:true});
}
if(typeof document!=="undefined"){
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
}
export {answerQuestion,langFor,fixCopy,createFixPanel};
