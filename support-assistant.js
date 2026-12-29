/* VICE support assistant — deterministic FAQ, no network requests or persistent storage. */
const copy={
en:{
 title:"VICE Assistant", badge:"Automated FAQ", disclosure:"This is an automated, limited FAQ, not a human or general-purpose AI. Messages stay in this page’s memory and are never sent or saved by the assistant. Do not enter passwords, personal data or private file paths.",
 hello:"Hi! I can answer questions about installing and using VICE Launcher. Choose a quick question or type your own.",
 label:"Type your question", placeholder:"How do I launch a game?", send:"Send", clear:"Clear chat", you:"You", bot:"VICE Assistant",
 starter:["How do I install VICE?","How do I choose a game EXE?","What about DLSS, FSR and ray tracing?","What if VICE does not start?"],
 downloads:"Open Downloads", pc:"Open PC Check", beta:"Open Beta", report:"Public bug report",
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
 subtitles:"The subtitle beta imports a user-supplied timed UTF-8 SRT or WebVTT file and shows a separate caption window. Timing is manual; it is not automatic translation. Exclusive fullscreen may hide the caption window.",
 game:"VICE is an independent launcher, not GTA VI and not affiliated with Rockstar Games. It does not provide game files, game downloads, an emulator, or official GTA VI PC support. Use only legally installed games and check Rockstar’s official information for the game itself.",
 trouble:"For a Windows launch problem, check that Windows 10/11 x64 and .NET Framework 4.8 are present, and that you chose the executable of an installed game. For a preview, check the matching architecture and package instructions. If it still fails, you can submit a public bug report with the VICE version, OS, architecture and non-sensitive error text. Do not include private paths, passwords or game files. Reports are public; a reply is not guaranteed.",
 privacy:"This assistant is an on-page FAQ: it uses local rules only. It does not send, collect or persist your chat messages; they are discarded on page reload. The optional public bug-report link opens GitHub, where anything you choose to post is public.",
 fallback:"I did not recognize that question. Try asking about installation, Windows/Linux/macOS, updates, choosing an EXE, hardware, DLSS/FSR, music, mods or subtitles. For reproducible problems, you can open a public bug report (never include private data)."
 }},
ru:{
 title:"VICE Assistant",badge:"Автоматический FAQ",disclosure:"Это ограниченный автоматический FAQ, не человек и не универсальный ИИ. Сообщения остаются в памяти этой страницы и не отправляются и не сохраняются помощником. Не вводи пароли, личные данные или приватные пути.",
 hello:"Привет! Я отвечаю на вопросы по установке и использованию VICE Launcher. Выбери быстрый вопрос или напиши свой.",
 label:"Напиши свой вопрос",placeholder:"Как запустить игру?",send:"Отправить",clear:"Очистить чат",you:"Ты",bot:"VICE Assistant",
 starter:["Как установить VICE?","Как выбрать EXE игры?","Что с DLSS, FSR и трассировкой?","Что делать, если VICE не запускается?"],
 downloads:"Открыть загрузки",pc:"Открыть проверку ПК",beta:"Открыть бета-функции",report:"Публичный отчёт об ошибке",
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
 subtitles:"Бета-функция субтитров импортирует собственный UTF-8 SRT или WebVTT с таймкодами и показывает отдельное окно. Синхронизация вручную; это не автоматический перевод. Эксклюзивный полноэкранный режим может скрыть окно.",
 game:"VICE — независимый лаунчер, не GTA VI и не продукт Rockstar Games. Он не предоставляет файлы или загрузку игры, эмулятор и официальную поддержку GTA VI на ПК. Используй только легально установленные игры; информацию о самой игре смотри у Rockstar.",
 trouble:"Если Windows-версия не запускается, проверь Windows 10/11 x64, .NET Framework 4.8 и правильный EXE установленной игры. Для бета-версии проверь архитектуру и инструкцию пакета. Если ошибка сохраняется, можно публично сообщить версию VICE, ОС, архитектуру и обезличенный текст ошибки. Не публикуй приватные пути, пароли или файлы игры. Ответ не гарантирован.",
 privacy:"Это FAQ на странице, работающий только по локальным правилам. Он не отправляет, не собирает и не сохраняет сообщения; при перезагрузке они исчезают. Публичный отчёт об ошибке открывает GitHub, где опубликованные тобой данные будут общедоступны.",
 fallback:"Не удалось распознать вопрос. Попробуй спросить об установке, Windows/Linux/macOS, обновлении, выборе EXE, оборудовании, DLSS/FSR, музыке, модах или субтитрах. При воспроизводимой ошибке можно создать публичный отчёт, не указывая личные данные."
 }},
uk:{
 title:"VICE Assistant",badge:"Автоматичний FAQ",disclosure:"Це обмежений автоматичний FAQ, а не людина чи універсальний ШІ. Повідомлення залишаються в пам’яті цієї сторінки й не надсилаються та не зберігаються помічником. Не вводь паролі, особисті дані чи приватні шляхи.",
 hello:"Привіт! Я відповідаю на запитання про встановлення та використання VICE Launcher. Обери швидке запитання або напиши своє.",
 label:"Напиши своє запитання",placeholder:"Як запустити гру?",send:"Надіслати",clear:"Очистити чат",you:"Ти",bot:"VICE Assistant",
 starter:["Як встановити VICE?","Як вибрати EXE гри?","Що з DLSS, FSR і трасуванням?","Що робити, якщо VICE не запускається?"],
 downloads:"Відкрити завантаження",pc:"Відкрити перевірку ПК",beta:"Відкрити бета-функції",report:"Публічний звіт про помилку",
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
 subtitles:"Бета-функція субтитрів імпортує власний UTF-8 SRT або WebVTT із таймкодами й показує окреме вікно. Синхронізація ручна; це не автоматичний переклад. Ексклюзивний повноекранний режим може приховати вікно.",
 game:"VICE — незалежний лаунчер, а не GTA VI та не продукт Rockstar Games. Він не надає файли або завантаження гри, емулятор чи офіційну підтримку GTA VI на ПК. Використовуй лише легально встановлені ігри; інформацію про саму гру дивись у Rockstar.",
 trouble:"Якщо Windows-версія не запускається, перевір Windows 10/11 x64, .NET Framework 4.8 і правильний EXE встановленої гри. Для попередньої збірки перевір архітектуру та інструкцію пакета. Якщо помилка зберігається, можна публічно повідомити версію VICE, ОС, архітектуру й знеособлений текст помилки. Не публікуй приватні шляхи, паролі або файли гри. Відповідь не гарантована.",
 privacy:"Це FAQ на сторінці, який працює лише за локальними правилами. Він не надсилає, не збирає та не зберігає повідомлення; після перезавантаження вони зникають. Публічний звіт про помилку відкриває GitHub, де опубліковані тобою відомості будуть загальнодоступні.",
 fallback:"Не вдалося розпізнати запитання. Спробуй спитати про встановлення, Windows/Linux/macOS, оновлення, вибір EXE, обладнання, DLSS/FSR, музику, моди або субтитри. Для відтворюваної помилки можна створити публічний звіт без особистих даних."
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
 ["subtitles", /subtitle|caption|srt|webvtt|translation|translate|субтит|переклад|перевод|локалізац|локализац/i],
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
const actionByKey={install:["downloads"],windows:["downloads"],linux:["downloads"],mac:["downloads"],platform:["downloads"],update:["downloads"],hardware:["pc"],graphics:["pc"],subtitles:["beta"],trouble:["report"],fallback:["report"]};
const memory=[];
const css=`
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
    else{const index={downloads:1,pc:5,beta:2}[key];a.href="?tab="+index;a.addEventListener("click",event=>{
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
 slot.replaceChildren(header,disclosure,log,starters,form,clear);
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
export {answerQuestion,langFor};
