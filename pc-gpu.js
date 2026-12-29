/* VICE PC Check: local, curated GPU model picker. No telemetry, no game FPS claims.
 * Manufacturer specifications linked in the UI; model tiers are approximate VICE guidance.
 */
(function () {
  'use strict';
  const rows=[];
  const vendors={n:'NVIDIA GeForce',a:'AMD Radeon',i:'Intel',p:'Apple'};
  function add(v,k,s){
    for(const line of s.split('|')){
      const [model,memory,tier]=line.trim().split(':');
      if(!model)continue;
      const sizes=memory?memory.split('/').map(Number):[null];
      for(const vram of sizes){
        const mobileLabel=k==='l' && !/M$|M XT$|[0-9]S$|[0-9]A$/i.test(model) ? ' Laptop GPU':'';
        const base=(v==='a'&&model.startsWith('Radeon ')?'AMD':vendors[v])+' '+model+mobileLabel;
        rows.push({vendor:v,kind:k,model,base,vram,tier:Number(tier)||0,
          label:base+(sizes.length>1?' '+vram+' GB':'')});
      }
    }
  }
  add('n','d','RTX 5090:32:4|RTX 5080:16:4|RTX 5070 Ti:16:4|RTX 5070:12:3|RTX 5060 Ti:8/16:3|RTX 5060:8:2|RTX 5050:8:2|RTX 4090:24:4|RTX 4080 Super:16:4|RTX 4080:16:4|RTX 4070 Ti Super:16:4|RTX 4070 Ti:12:3|RTX 4070 Super:12:3|RTX 4070:12:3|RTX 4060 Ti:8/16:2|RTX 4060:8:2|RTX 3090 Ti:24:4|RTX 3090:24:4|RTX 3080 Ti:12:3|RTX 3080:10/12:3|RTX 3070 Ti:8:3|RTX 3070:8:3|RTX 3060 Ti:8:2|RTX 3060:8/12:2|RTX 3050:6/8:1|RTX 2080 Ti:11:3|RTX 2080 Super:8:2|RTX 2080:8:2|RTX 2070 Super:8:2|RTX 2070:8:2|RTX 2060 Super:8:2|RTX 2060:6/12:1|GTX 1660 Ti:6:1|GTX 1660 Super:6:1|GTX 1660:6:1|GTX 1650 Super:4:1|GTX 1650:4:1|GTX 1630:4:0|GTX 1080 Ti:11:2|GTX 1080:8:1|GTX 1070 Ti:8:1|GTX 1070:8:1|GTX 1060:3/6:1|GTX 1050 Ti:4:0|GTX 1050:2/3:0|GT 1030:2:0|GTX 980 Ti:6:1|GTX 980:4:1|GTX 970:4:1|GTX 960:2/4:0|GTX 950:2:0|GTX 750 Ti:2:0');
  add('n','l','RTX 5090:24:4|RTX 5080:16:4|RTX 5070 Ti:12:3|RTX 5070:8:3|RTX 5060:8:2|RTX 5050:8:2|RTX 4090:16:4|RTX 4080:12:3|RTX 4070:8:2|RTX 4060:8:2|RTX 4050:6:1|RTX 3080 Ti:16:3|RTX 3080:8/16:3|RTX 3070 Ti:8:2|RTX 3070:8:2|RTX 3060:6:2|RTX 3050 Ti:4:1|RTX 3050:4/6:1|RTX 2080 Super:8:2|RTX 2080:8:2|RTX 2070 Super:8:2|RTX 2070:8:2|RTX 2060:6:1|GTX 1660 Ti:6:1|GTX 1650 Ti:4:1|GTX 1650:4:1|GTX 1080:8:1|GTX 1070:8:1|GTX 1060:6:1|GTX 1050 Ti:4:0|GTX 1050:2/4:0|MX 570::0|MX 550::0|MX 450::0|MX 350::0|MX 250::0|MX 150::0');
  add('a','d','RX 9070 XT:16:4|RX 9070:16:4|RX 9060 XT:8/16:3|RX 9060:8:2|RX 7900 XTX:24:4|RX 7900 XT:20:4|RX 7900 GRE:16:3|RX 7800 XT:16:3|RX 7700 XT:12:3|RX 7600 XT:16:2|RX 7600:8:2|RX 6950 XT:16:4|RX 6900 XT:16:3|RX 6800 XT:16:3|RX 6800:16:3|RX 6750 XT:12:3|RX 6700 XT:12:2|RX 6700:10:2|RX 6650 XT:8:2|RX 6600 XT:8:2|RX 6600:8:2|RX 6500 XT:4/8:1|RX 6400:4:1|RX 5700 XT:8:2|RX 5700:8:2|RX 5600 XT:6:1|RX 5500 XT:4/8:1|RX 590:8:1|RX 580:4/8:1|RX 570:4/8:1|RX 480:4/8:1|RX 470:4/8:1|RX Vega 64:8:1|RX Vega 56:8:1|Radeon VII:16:2');
  add('a','l','RX 7900M:16:3|RX 7600M XT:8:2|RX 7600M:8:2|RX 7700S:8:2|RX 7600S:8:2|RX 6850M XT:12:3|RX 6800M:12:3|RX 6700M:10:2|RX 6600M:8:2|RX 6500M:4:1|RX 6300M:2:0|RX 6800S:8:2|RX 6700S:8:2|RX 6600S:4:1');
  add('i','d','Arc B580:12:2|Arc B570:10:2|Arc A770:8/16:2|Arc A750:8:2|Arc A580:8:2|Arc A380:6:1|Arc A310:4:0');
  add('i','l','Arc A770M:16:2|Arc A730M:12:2|Arc A570M:8:1|Arc A550M:8:1|Arc A530M:4:1|Arc A370M:4:1|Arc A350M:4:0');
  add('a','g','890M::1|880M::1|860M::1|840M::0|780M::1|760M::1|740M::0|680M::1|660M::0|610M::0|Vega 8::0|Vega 7::0|Vega 6::0|Vega 3::0|Radeon Graphics::0');
  add('i','g','Arc 140V::1|Arc 130V::1|Arc 140T::1|Arc 130T::1|Iris Xe Graphics::0|Iris Plus Graphics::0|UHD Graphics 770::0|UHD Graphics 730::0|UHD Graphics 630::0|UHD Graphics 620::0|UHD Graphics::0|HD Graphics 630::0|HD Graphics 620::0|HD Graphics 520::0|HD Graphics 4600::0|HD Graphics 4000::0|HD Graphics::0');
  add('p','g','M4 Max::0|M4 Pro::0|M4::0|M3 Max::0|M3 Pro::0|M3::0|M2 Ultra::0|M2 Max::0|M2 Pro::0|M2::0|M1 Ultra::0|M1 Max::0|M1 Pro::0|M1::0');

  const copy={
    en:{placeholder:'e.g. RTX 4070, GTX 1060 6 GB, RX 6600, Arc B580',hint:'Type a model or paste its full name. Select desktop, laptop or VRAM variant if offered.',clear:'Clear GPU',choose:'Select a graphics card',none:'No catalogue match. You may enter the name and VRAM manually.',matches:'Suggestions:',identified:'Identified:',unknown:'GPU not identified from the catalogue; no hardware tier is assigned.',unselected:'Choose an exact variant to receive a GPU estimate.',desktop:'Desktop',laptop:'Laptop',shared:'Integrated / unified',manual:'VRAM varies / confirm manually',sharedMem:'Shared or unified memory; dedicated VRAM not assigned',memory:'Catalogue VRAM',mismatch:'Your entered VRAM differs from the catalogue value. Verify the card variant.',tierLabel:'Approximate graphics class (general PC gaming)',tiers:['Basic or older graphics','Older / entry-level gaming','Midrange gaming','Upper-midrange gaming','High-end gaming'],advice:['Limited headroom for demanding newer PC games. Prefer modest settings and check supported features.','Try conservative graphics/resolution first in supported games. Check texture memory and CPU limits.','A balanced starting point for compatible PC games. Adjust graphics based on measured performance.','More graphics headroom for compatible PC games; verify drivers and actual frame times.','Ample graphics headroom in many compatible PC games; matching CPU, drivers and memory still matter.'],apple:'Unified memory and Metal support vary by chip; the VICE PC gaming class is not rated for Apple Silicon.',mobile:'Laptop performance depends on power limits and cooling; it is not equivalent to the desktop card.',cpuWarning:'CPU performance is not scored. A supported game, processor, drivers and operating system are still required.',ramLow:'Entered RAM is under 8 GB; general multitasking and modern PC games may be constrained.',ramMid:'Entered RAM is 8–15 GB; leave headroom for the operating system and background tasks.',ramHigh:'Entered RAM is 16 GB or more; actual game and OS requirements still apply.',dlss20:'NVIDIA DLSS Super Resolution in supported RTX games.',dlss40:'NVIDIA DLSS Super Resolution and Frame Generation in supported games.',dlss50:'NVIDIA DLSS Super Resolution, Frame Generation and Multi Frame Generation in supported games.',gtx:'No NVIDIA DLSS support on GTX; check other supported scaling options in the actual game.',amd:'Check AMD FSR compatibility for this GPU and the game; available features depend on the FSR version.',arc:'Intel XeSS support depends on the game and hardware; check the supported features.',rt:'Hardware ray tracing available in supported games; performance varies.',notRated:'General PC gaming class not rated for this chip.',sources:'GPU specifications & supported technologies',privacy:'Suggestions run locally in this page. Your typed configuration is not uploaded.',noFps:'This is a general hardware review, not a GTA VI PC benchmark or a prediction of FPS.',ram:'Memory note',cap:'Capabilities'},
    uk:{placeholder:'Наприклад RTX 4070, GTX 1060 6 GB, RX 6600, Arc B580',hint:'Введи модель або встав повну назву. Вибери версію для ПК / ноутбука або обсяг VRAM, якщо є варіанти.',clear:'Очистити відеокарту',choose:'Вибери відеокарту',none:'Моделі немає в каталозі. Можна ввести назву та VRAM вручну.',matches:'Варіанти:',identified:'Розпізнано:',unknown:'Відеокарту не знайдено в каталозі; клас обладнання не визначено.',unselected:'Вибери точний варіант, щоб отримати оцінку GPU.',desktop:'ПК',laptop:'Ноутбук',shared:'Вбудована / об’єднана',manual:'Обсяг VRAM різниться / уточни вручну',sharedMem:'Спільна або об’єднана пам’ять; виділену VRAM не визначено',memory:'VRAM за каталогом',mismatch:'Вказаний обсяг VRAM відрізняється від каталогу. Перевір версію відеокарти.',tierLabel:'Приблизний графічний клас (загальний для ігор ПК)',tiers:['Базова або застаріла графіка','Застарілий / початковий ігровий клас','Середній ігровий клас','Вище середнього','Високий ігровий клас'],advice:['Обмежений запас для вимогливих нових ігор. Вибирай помірні налаштування й перевір можливості.','Почни з помірних налаштувань і роздільності у сумісних іграх. Перевір пам’ять текстур і процесор.','Збалансований старт для сумісних ігор ПК. Змінюй налаштування за фактичною продуктивністю.','Є більший запас для сумісних ігор ПК; перевір драйвери й реальну плавність.','Значний запас у багатьох сумісних іграх ПК; процесор, драйвери й пам’ять теж важливі.'],apple:'Об’єднана пам’ять і Metal залежать від чипа; ігровий клас VICE для ПК не оцінює Apple Silicon.',mobile:'Продуктивність ноутбука залежить від ліміту живлення й охолодження; вона не дорівнює настільній карті.',cpuWarning:'Продуктивність процесора не оцінюється. Потрібні сумісні гра, процесор, драйвери та ОС.',ramLow:'Вказано менше 8 ГБ ОЗУ; багатозадачність та сучасні ігри можуть бути обмежені.',ramMid:'Вказано 8–15 ГБ ОЗУ; залиш запас для ОС і фонових програм.',ramHigh:'Вказано 16 ГБ ОЗУ або більше; реальні вимоги гри та ОС залишаються важливими.',dlss20:'NVIDIA DLSS Super Resolution у сумісних RTX-іграх.',dlss40:'NVIDIA DLSS Super Resolution і Frame Generation у сумісних іграх.',dlss50:'NVIDIA DLSS Super Resolution, Frame Generation і Multi Frame Generation у сумісних іграх.',gtx:'NVIDIA DLSS не підтримується на GTX; перевір інші варіанти масштабування в грі.',amd:'Перевір сумісність AMD FSR з цією картою та грою; функції залежать від версії FSR.',arc:'Підтримка Intel XeSS залежить від гри й обладнання; перевір доступні функції.',rt:'Апаратне трасування променів у сумісних іграх; продуктивність варіюється.',notRated:'Загальний ігровий клас ПК для цього чипа не оцінено.',sources:'Характеристики GPU та підтримувані технології',privacy:'Підказки працюють локально на сторінці. Введені характеристики не завантажуються на сервер.',noFps:'Це загальна оцінка обладнання, а не тест GTA VI для ПК чи прогноз FPS.',ram:'Примітка про пам’ять',cap:'Можливості'},
    ru:{placeholder:'Например RTX 4070, GTX 1060 6 GB, RX 6600, Arc B580',hint:'Введи модель или вставь полное название. Выбери вариант для ПК / ноутбука или объём VRAM, если есть варианты.',clear:'Очистить видеокарту',choose:'Выбери видеокарту',none:'Модели нет в каталоге. Можно ввести название и VRAM вручную.',matches:'Варианты:',identified:'Определено:',unknown:'Видеокарта не найдена в каталоге; класс оборудования не определён.',unselected:'Выбери точный вариант для оценки GPU.',desktop:'ПК',laptop:'Ноутбук',shared:'Встроенная / объединённая',manual:'Объём VRAM различается / уточни вручную',sharedMem:'Общая или объединённая память; выделенная VRAM не определена',memory:'VRAM по каталогу',mismatch:'Введённый объём VRAM отличается от каталога. Проверь вариант видеокарты.',tierLabel:'Примерный графический класс (общий для игр ПК)',tiers:['Базовая или устаревшая графика','Устаревшая / начальная игровая','Средний игровой класс','Выше среднего','Высокий игровой класс'],advice:['Ограниченный запас для требовательных новых игр. Выбирай умеренные настройки и проверь возможности.','Начни с умеренных настроек и разрешения в совместимых играх. Проверь память текстур и процессор.','Сбалансированный старт для совместимых ПК-игр. Меняй настройки по реальной производительности.','Больше запаса для совместимых игр; проверь драйверы и реальную плавность.','Значительный запас во многих совместимых ПК-играх; процессор, драйверы и память тоже важны.'],apple:'Объединённая память и Metal зависят от чипа; VICE не оценивает игровой класс Apple Silicon для ПК.',mobile:'Производительность ноутбука зависит от лимита питания и охлаждения; она не равна настольной карте.',cpuWarning:'Производительность процессора не оценивается. Нужны совместимые игра, процессор, драйверы и ОС.',ramLow:'Указано меньше 8 ГБ ОЗУ; многозадачность и современные игры могут быть ограничены.',ramMid:'Указано 8–15 ГБ ОЗУ; оставь запас для ОС и фоновых программ.',ramHigh:'Указано 16 ГБ ОЗУ или больше; реальные требования игры и ОС всё равно важны.',dlss20:'NVIDIA DLSS Super Resolution в совместимых RTX-играх.',dlss40:'NVIDIA DLSS Super Resolution и Frame Generation в совместимых играх.',dlss50:'NVIDIA DLSS Super Resolution, Frame Generation и Multi Frame Generation в совместимых играх.',gtx:'NVIDIA DLSS не поддерживается на GTX; проверь другие варианты масштабирования в игре.',amd:'Проверь совместимость AMD FSR с этой видеокартой и игрой; функции зависят от версии FSR.',arc:'Поддержка Intel XeSS зависит от игры и оборудования; проверь доступные функции.',rt:'Аппаратная трассировка лучей в поддерживаемых играх; производительность различается.',notRated:'Общий игровой класс ПК для этого чипа не оценён.',sources:'Характеристики GPU и поддерживаемые технологии',privacy:'Подсказки работают локально на странице. Введённые характеристики не загружаются на сервер.',noFps:'Это общая оценка оборудования, а не тест GTA VI для ПК или прогноз FPS.',ram:'Примечание о памяти',cap:'Возможности'}
  };
  function parse(value){
    let raw=String(value||'').normalize('NFKC').toLowerCase().replace(/[®™©]/g,'');
    const laptop=/(?:\blaptop\b|\bnotebook\b|\bmobile\b|max[\s-]?[qp]\b|ноутбук|мобильн|мобільн)/iu.test(raw);
    const desktop=/(?:\bdesktop\b|\bdiscrete\b|настольн|настіл)/iu.test(raw);
    const memory=raw.match(/(?<!\d)(\d{1,2})\s*(?:gib|gb|гіб|гб)(?![\p{L}\d])/iu);
    const vendor=/nvidia|geforce/i.test(raw)?'n':/amd|radeon/i.test(raw)?'a':/\bintel\b/i.test(raw)?'i':/\bapple\b/i.test(raw)?'p':null;
    raw=raw.replace(/(?<!\d)\d{1,2}\s*(?:gib|gb|гіб|гб)(?![\p{L}\d])/giu,' ')
      .replace(/\bgddr[3-7]x?\b|\bvr[a]?m\b|\bnvidia\b|\bgeforce\b|\bamd\b|\bradeon\b|\bintel\b|\bapple\b|\bgraphics\b|\bgpu\b|\blaptop\b|\bnotebook\b|\bmobile\b|\bdesktop\b|\bdiscrete\b|\bmax[\s-]?[qp]\b/gi,' ')
      .replace(/ноутбук[\p{L}]*|мобильн[\p{L}]*|мобільн[\p{L}]*|настольн[\p{L}]*|настіл[\p{L}]*/giu,'');
    let key=raw.replace(/[^a-z0-9]/g,'');if(!key&&vendor==='a'&&/radeon.+graphics/i.test(String(value)))key='radeongraphics';
    return {key,mem:memory?Number(memory[1]):null,laptop,desktop,vendor};
  }
  // Empty integrated Radeon/HD Graphics names need unique keys instead of auto-matching brand-only input.
  for(const r of rows){
    r.key=parse(r.model).key;
    if(!r.key) r.key=r.vendor==='a'?'radeongraphics':'intelgraphics';
    r.short=r.key.replace(/^(?:rtx|gtx|gt|rx|arc)/,'');
  }
  function editDistanceOne(a,b){
    if(Math.abs(a.length-b.length)>1)return false;
    if(a.length===b.length){let errors=0,at=-1;for(let i=0;i<a.length;i++)if(a[i]!==b[i]){errors++;at=i;if(errors>2)return false;}if(errors<=1)return true;return at>0&&a[at-1]===b[at]&&a[at]===b[at-1];}
    if(a.length>b.length)[a,b]=[b,a];
    let i=0,j=0,miss=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;}else{miss++;j++;if(miss>1)return false;}}return true;
  }
  function search(value,limit=10){
    const q=parse(value);
    if(!q.key&&!q.vendor)return [];
    if(q.key&&q.key.length>70)return [];
    return rows.map((r,index)=>{
      if(q.vendor&&r.vendor!==q.vendor)return null;
      if(q.laptop&&r.kind!=='l')return null;
      if(q.desktop&&r.kind!=='d')return null;
      let score=0;
      if(!q.key&&q.vendor===r.vendor) score=60;
      else if(q.key===r.key)score=150;
      else if(q.key===r.short)score=133;
      else if(q.key.length>=2&&r.key.startsWith(q.key))score=110;
      else if(q.key.length>=2&&r.short.startsWith(q.key))score=101;
      else if(q.key.length>=3&&r.key.includes(q.key))score=90;
      else if(q.key.length>=5&&/\d{3}/.test(q.key)&&(
        (r.key.startsWith(q.key.slice(0,2))&&editDistanceOne(q.key,r.key))||editDistanceOne(q.key,r.short)))score=45;
      else if(q.vendor&&r.key.length>=5&&q.key.includes(r.key))score=70;
      if(!score)return null;
      if(q.mem!==null)score+=(r.vram===q.mem?20:-28);
      if(!q.laptop&&!q.desktop&&r.kind==='d')score+=7;
      if(r.key===q.key&&q.mem!==null&&r.vram===q.mem)score+=30;
      return {r,index,score};
    }).filter(Boolean).sort((a,b)=>b.score-a.score||a.index-b.index).slice(0,limit).map(x=>x.r);
  }
  function exact(value){
    const q=parse(value);if(!q.key)return null;
    let candidates=rows.filter(r=>r.key===q.key&&(!q.vendor||r.vendor===q.vendor)&&(!q.laptop||r.kind==='l')&&(!q.desktop||r.kind==='d')&&(q.mem===null||q.mem===r.vram));
    if(!q.laptop&&!q.desktop&&candidates.some(r=>r.kind==='d'))candidates=candidates.filter(r=>r.kind==='d');
    return candidates.length===1?candidates[0]:null;
  }
  function texts(locale){return copy[locale]||copy.en;}
  function kind(r,t){return r.kind==='l'?t.laptop:r.kind==='g'?t.shared:t.desktop;}
  function detail(r,t){return (r.vram===null?(r.kind==='g'?t.sharedMem:t.manual):r.vram+' GB VRAM')+' · '+kind(r,t);}
  function field(label,locale){
    const t=texts(locale);
    return '<div class="gpu-field"><label for="pc-gpu">'+label+'</label><div class="gpu-input-wrap"><input id="pc-gpu" maxlength="120" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="'+t.placeholder+'" aria-describedby="pc-gpu-hint"><button hidden type="button" id="pc-gpu-clear" class="gpu-clear" aria-label="'+t.clear+'" title="'+t.clear+'">×</button></div><ul hidden id="pc-gpu-list" class="gpu-list" role="listbox" aria-label="'+t.choose+'"></ul><div id="pc-gpu-hint" class="gpu-hint" aria-live="polite">'+t.hint+'</div></div>';
  }
  function sourceLinks(locale){
    const t=texts(locale);
    return '<details class="gpu-sources"><summary>'+t.sources+'</summary><div><a href="https://www.nvidia.com/en-us/geforce/graphics-cards/compare/" target="_blank" rel="noopener">NVIDIA GeForce</a> · <a href="https://www.nvidia.com/en-us/geforce/laptops/compare/" target="_blank" rel="noopener">GeForce Laptop</a> · <a href="https://www.nvidia.com/en-us/geforce/technologies/dlss/" target="_blank" rel="noopener">DLSS</a> · <a href="https://www.amd.com/en/products/specifications/graphics.html" target="_blank" rel="noopener">AMD Radeon</a> · <a href="https://www.amd.com/en/products/graphics/technologies/fidelityfx/supported-games.html" target="_blank" rel="noopener">FSR</a> · <a href="https://www.intel.com/content/www/us/en/ark/products/series/227960/intel-arc-dedicated-graphics-family.html" target="_blank" rel="noopener">Intel Arc</a> · <a href="https://www.intel.com/content/www/us/en/developer/topic-technology/gamedev/xess.html" target="_blank" rel="noopener">XeSS</a></div><p class="fineprint">'+t.noFps+' '+t.privacy+'</p></details>';
  }
  function report(r,l,actual,ram,inputValue=''){
    const t=texts(l),lines=[];
    if(!r){lines.push(inputValue&&search(inputValue).length?t.unselected:t.unknown);}
    else{
      lines.push(t.identified+' '+r.label+' ('+kind(r,t)+')');
      if(r.vram!==null){lines.push(t.memory+': '+r.vram+' GB');if(actual!==''&&actual!=null&&Number(actual)!==r.vram)lines.push(t.mismatch);}
      else lines.push(r.kind==='g'?t.sharedMem:t.manual);
      if(r.vendor==='p')lines.push(t.apple);
      else if(r.kind==='g')lines.push(t.notRated+' '+t.advice[0]);
      else {lines.push(t.tierLabel+': '+t.tiers[r.tier]+'.');lines.push(t.advice[r.tier]);}
      if(r.kind==='l')lines.push(t.mobile);
      const caps=[];
      if(r.vendor==='n'&&/^RTX 50/.test(r.model))caps.push(t.dlss50,t.rt);
      else if(r.vendor==='n'&&/^RTX 40/.test(r.model))caps.push(t.dlss40,t.rt);
      else if(r.vendor==='n'&&/^RTX /.test(r.model))caps.push(t.dlss20,t.rt);
      else if(r.vendor==='n')caps.push(t.gtx);
      else if(r.vendor==='a'){caps.push(t.amd);if(/^RX [679]\d{3}/.test(r.model))caps.push(t.rt);}
      else if(r.vendor==='i'&&/^Arc /.test(r.model)){caps.push(t.arc);if(r.kind!=='g')caps.push(t.rt);}
      if(caps.length)lines.push(t.cap+': '+caps.join(' '));
    }
    if(ram!==''&&ram!=null&&Number(ram)>0){lines.push(t.ram+': '+(Number(ram)<8?t.ramLow:Number(ram)<16?t.ramMid:t.ramHigh));}
    lines.push(t.cpuWarning,t.noFps);
    return lines.join('\n');
  }
  function mount(form,locale){
    const t=texts(locale),input=form.querySelector('#pc-gpu'),memory=form.querySelector('#pc-vram');
    const clear=form.querySelector('#pc-gpu-clear'),list=form.querySelector('#pc-gpu-list'),hint=form.querySelector('#pc-gpu-hint');
    if(!input||!memory||!clear||!list||!hint)return null;
    const holder=input.closest('.gpu-field');
    let items=[],active=-1,selected=null,autoMem=null,manualMem=memory.value!=='';
    input.setAttribute('role','combobox');input.setAttribute('aria-haspopup','listbox');input.setAttribute('aria-expanded','false');input.setAttribute('aria-autocomplete','list');input.setAttribute('aria-controls',list.id);
    function close(){list.hidden=true;input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant');active=-1;}
    function announce(model,other){hint.textContent=model?t.identified+' '+model.label+' · '+detail(model,t):(other||t.hint);}
    function setAuto(model,force){
      if(!model||model.vram===null){if(autoMem!==null&&memory.value===String(autoMem)&&!manualMem)memory.value='';autoMem=null;return;}
      if(force||!manualMem||memory.value===''){
        memory.value=String(model.vram);autoMem=model.vram;manualMem=false;
      }
    }
    function choose(model){selected=model;input.value=model.label;setAuto(model,true);announce(model);close();clear.hidden=false;input.focus({preventScroll:true});close();form.dispatchEvent(new Event('vice-gpu-change',{bubbles:true}));}
    function activate(index){
      if(!items.length)return;active=(index+items.length)%items.length;
      for(let i=0;i<list.children.length;i++)list.children[i].setAttribute('aria-selected',String(i===active));
      const node=list.children[active];input.setAttribute('aria-activedescendant',node.id);node.scrollIntoView({block:'nearest'});
    }
    function suggestions(){
      const raw=input.value.trim();clear.hidden=raw==='';items=raw?search(raw):[];active=-1;list.textContent='';
      if(!items.length){close();announce(selected,raw?t.none:t.hint);return;}
      items.forEach((r,i)=>{
        const node=document.createElement('li');node.className='gpu-option';node.id='pc-gpu-option-'+i;
        node.setAttribute('role','option');node.setAttribute('aria-selected','false');node.dataset.index=String(i);
        const title=document.createElement('span');title.className='gpu-name';title.textContent=r.label;
        const subtitle=document.createElement('small');subtitle.textContent=detail(r,t);
        node.append(title,subtitle);list.append(node);
      });
      list.hidden=false;input.setAttribute('aria-expanded','true');announce(selected,t.matches+' '+items.length+' · '+t.choose);
    }
    function update(){
      // A new name invalidates the preceding auto-fill but retains user-entered memory.
      const next=exact(input.value);
      if(next!==selected){
        if(autoMem!==null&&memory.value===String(autoMem)&&!manualMem)memory.value='';
        autoMem=null;selected=next;if(selected)setAuto(selected,false);
      }
      suggestions();
    }
    input.addEventListener('input',update);
    input.addEventListener('focus',()=>{if(input.value.trim()&&(!selected||input.value!==selected.label))suggestions();});
    input.addEventListener('keydown',evt=>{
      if(evt.key==='Escape'){close();return;}
      if(evt.key==='ArrowDown'||evt.key==='ArrowUp'){
        if(list.hidden)suggestions();if(!items.length)return;evt.preventDefault();activate(active<0?(evt.key==='ArrowDown'?0:items.length-1):active+(evt.key==='ArrowDown'?1:-1));
      }else if(evt.key==='Enter'&&!list.hidden&&active>=0){evt.preventDefault();choose(items[active]);}
      else if(evt.key==='Tab')close();
    });
    list.addEventListener('pointerdown',evt=>{if(evt.pointerType==='mouse'&&evt.target.closest('[role=option]'))evt.preventDefault();});
    list.addEventListener('click',evt=>{const item=evt.target.closest('[role=option]');if(item&&items[Number(item.dataset.index)])choose(items[Number(item.dataset.index)]);});
    holder.addEventListener('focusout',()=>{setTimeout(()=>{if(!holder.contains(document.activeElement))close();},180);});
    form.addEventListener('pointerdown',evt=>{if(!holder.contains(evt.target))close();});
    memory.addEventListener('input',()=>{manualMem=true;autoMem=null;});
    clear.addEventListener('click',()=>{input.value='';selected=null;if(autoMem!==null&&memory.value===String(autoMem)&&!manualMem)memory.value='';autoMem=null;clear.hidden=true;announce(null);close();input.focus();form.dispatchEvent(new Event('vice-gpu-change',{bubbles:true}));});
    form.addEventListener('submit',close);
    if(input.value){selected=exact(input.value);if(selected){setAuto(selected,false);announce(selected);}clear.hidden=false;}
    return {getModel:()=>selected||exact(input.value),report:()=>report(selected||exact(input.value),locale,memory.value,form.querySelector('#pc-ram')?.value||'',input.value),close};
  }
  window.ViceGpuCheck=Object.freeze({field,sourceLinks,mount,search,exact,report,parse,texts,count:rows.length});
})();