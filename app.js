(function () {
  try {
    if (window.Telegram && window.Telegram.WebApp) {
      window.Telegram.WebApp.ready();
      window.Telegram.WebApp.expand();
    }
  } catch (err) {
  }

  var KEEPERS_DATA = {
    stepa: {
      badge: 'Неделя 1 · Сон, энергия и топливо',
      badgeColor: '#B84D18',
      bg: '#FDF1E8',
      name: 'Дед Стёпа (Степан Игнатьевич)',
      img: 'assets/keeper-stepa.jpg',
      alt: 'Портрет Деда Стёпы',
      cover: 'На вид — спокойный соседский мастер в плотной рабочей куртке со старым металлическим термосом. Чинит расшатанные петли, режим сна и привычку хвататься за телефон раньше, чем проснулась голова.',
      quote: '«Не чини сразу весь дом. Сначала подкрути одну петлю, которая скрипит каждое утро.»',
      tools: ['Красный коридор сна', 'Вода быстрее ленты', 'Перезагрузка 90 секунд', 'Закон 10%'],
      secret: 'В сериях RadugaAi у Стёпы иногда на долю секунды замирает пар над кружкой и с идеальной точностью срабатывает старый секундомер — но он тут же отшучивается, что дело в крепком чае.'
    },
    aglaya: {
      badge: 'Неделя 2 · Дела, деньги, дедлайны и ИИ',
      badgeColor: '#7A1C32',
      bg: '#FBEFF2',
      name: 'Аглая Львовна',
      img: 'assets/keeper-aglaya.jpg',
      alt: 'Портрет Аглаи Львовны',
      cover: 'Безупречно собранный редактор и системный практик в глубоком бордовом жакете с очками на тонкой цепочке. Одним вопросом отсекает пустую суету, импульсивные траты и слепое доверие нейросетям.',
      quote: '«Хаос любит громкие обещания с понедельника. Порядок начинается с одной черновой строчки сегодня.»',
      tools: ['Правило одной грязной строчки', 'Счётчик утечки времени', 'Пауза 24 часа перед покупкой', 'Чёрный фильтр ИИ'],
      secret: 'В очках Аглаи Львовны иногда отражаются строки и расчёты, которых нет на экране перед ней, а любой раздутый отчёт сжимается до сути за три секунды.'
    },
    kira: {
      badge: 'Неделя 3 · Отношения, спокойствие и границы',
      badgeColor: '#2F3872',
      bg: '#EEF0FA',
      name: 'Кира',
      img: 'assets/keeper-kira.jpg',
      alt: 'Портрет Киры',
      cover: 'Тихая и очень точная наблюдательница в уютном тёмно-синем худи с наушниками и бумажным блокнотом. Помогает переводить колючие обиды на человеческий язык и говорить спокойное «нет» без чувства вины.',
      quote: '«Чужие ожидания — это не чрезвычайная ситуация. Ты имеешь право ответить после паузы.»',
      tools: ['Остывший черновик 15 минут', 'Переводчик обиды в просьбу', 'Честное НЕТ без оправданий', 'Анти-чтение мыслей'],
      secret: 'В наушниках Киры часто вообще ничего не играет: она слышит скрытую усталость собеседника раньше, чем человек произносит первую резкую фразу.'
    }
  };

  var QUIZ_DATA = {
    energy: {
      bg: '#FDF1E8',
      title: 'Ваш первый проводник — Дед Стёпа (Неделя 1: Сон и топливо)',
      desc: 'Микро-шаг на сегодня: за 30 минут до сна уберите телефон из кровати («Красный коридор сна») и поставьте стакан воды у тумбочки, чтобы утром выпить воду быстрее ленты.',
      btnText: 'Смотреть Неделю 1 в тетради ↓',
      targetWeek: 'w1',
      keeper: 'stepa'
    },
    work: {
      bg: '#FBEFF2',
      title: 'Ваш первый проводник — Аглая Львовна (Неделя 2: Дела, деньги и ИИ)',
      desc: 'Микро-шаг на сегодня: откройте задачу, которую откладывали больше 3 дней, и напишите ровно одну черновую строчку («Правило одной грязной строчки») — без оценки и правок.',
      btnText: 'Смотреть Неделю 2 в тетради ↓',
      targetWeek: 'w2',
      keeper: 'aglaya'
    },
    bounds: {
      bg: '#EEF0FA',
      title: 'Ваш первый проводник — Кира (Неделя 3: Спокойное общение и границы)',
      desc: 'Микро-шаг на сегодня: если сообщение вызывает раздражение или давление, наберите ответ в заметках и оставьте «остывать» на 15 минут, не нажимая отправку сгоряча.',
      btnText: 'Смотреть Неделю 3 в тетради ↓',
      targetWeek: 'w3',
      keeper: 'kira'
    }
  };

  var WEEKS_DATA = {
    w1: {
      title: 'Неделя 1 (Шаги 1–7) · Дед Стёпа: Сон, энергия и базовая опора',
      items: [
        'Вход: честная Точка А, Карта личных кочек и легальная «Страница срыва»',
        '«Красный коридор сна» — возвращаем голове тихое торможение вечером',
        '«Вода быстрее ленты» — первые 10 минут утра без чужих новостей',
        'Перезагрузка за 90 секунд и «Закон 10%» для дней, когда совсем нет сил'
      ]
    },
    w2: {
      title: 'Неделя 2 (Шаги 8–14) · Аглая Львовна: Дела, деньги и нейросети',
      items: [
        '«Правило одной грязной строчки» против прокрастинации и страха чистого листа',
        '«Счётчик утечки» — куда незаметно уходят часы и мелкие суммы',
        '«Пауза 24 часа» перед эмоциональными онлайн-покупками + письмо на экваторе',
        '«Чёрный фильтр ИИ» — как проверять нейросети, чтобы они экономили время, а не плодили ошибки'
      ]
    },
    w3: {
      title: 'Неделя 3 (Шаги 15–21) · Кира: Отношения, переписки и личные границы',
      items: [
        '«Остывший черновик 15 минут» — стоп-кран перед ссорой в мессенджере',
        '«Переводчик обиды» — как перевести упрёк в спокойную конкретную просьбу',
        '«Честное НЕТ без вины» — короткие формулировки отказа без длинных оправданий',
        '«Анти-чтение мыслей» и финальная сверка Точки Б после 21 шага'
      ]
    },
    bonuses: {
      title: 'Финальный трекер + 4 бонусных набора внутри PDF (входят в 690 ₽)',
      items: [
        'Наглядный трекер 21 шага и шпаргалка всех правил на 1 лист А4',
        'Бонус 1: «Быстрый старт за 3 дня» для мягкого перезапуска после пауз',
        'Бонус 2 и 3: 9 экстренных карточек «Анти-срыв» + 5 проверок ИИ от Аглаи Львовны',
        'Бонус 4: 12 готовых спокойных фраз от Киры для сложных разговоров'
      ]
    }
  };

  var state = {
    activeFilter: 'all',
    quizTopic: 'energy',
    activeWeek: 'w1',
    selectedKeeper: 'stepa',
    secretOpen: false,
    starterChecks: { dayA: false, dayB: false, dayC: false },
    starterNotes: { dayA: '', dayB: '', dayC: '' }
  };

  try {
    var raw = localStorage.getItem('smallsteps_starter_v1');
    if (raw) {
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        if (parsed.checks) {
          state.starterChecks.dayA = Boolean(parsed.checks.dayA);
          state.starterChecks.dayB = Boolean(parsed.checks.dayB);
          state.starterChecks.dayC = Boolean(parsed.checks.dayC);
        }
        if (parsed.notes) {
          state.starterNotes.dayA = String(parsed.notes.dayA || '');
          state.starterNotes.dayB = String(parsed.notes.dayB || '');
          state.starterNotes.dayC = String(parsed.notes.dayC || '');
        }
      }
    }
  } catch (e) {
  }

  function saveStarterState() {
    try {
      localStorage.setItem('smallsteps_starter_v1', JSON.stringify({
        checks: state.starterChecks,
        notes: state.starterNotes
      }));
    } catch (e) {
    }
  }

  var toastTimer = null;
  function showToast(message) {
    var toastEl = document.getElementById('appToast');
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('visible');
    }, 3200);
  }

  function copyTextSafe(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast('Ссылка на бота @SmallSteps_21_Bot скопирована!');
      }).catch(function () {
        fallbackCopy(text);
      });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast('Ссылка на бота @SmallSteps_21_Bot скопирована!');
    } catch (err) {
      showToast('Бот в Telegram: t.me/SmallSteps_21_Bot');
    }
  }

  function renderFilter() {
    var pills = document.querySelectorAll('[data-filter]');
    for (var i = 0; i < pills.length; i++) {
      var f = pills[i].getAttribute('data-filter');
      pills[i].classList.toggle('active', f === state.activeFilter);
    }

    var cardFree = document.getElementById('cardFree');
    var cardMain = document.getElementById('cardMainQuest');
    var cardClub = document.getElementById('cardClubSoon');
    var catalogCountLabel = document.getElementById('catalogCountLabel');

    if (state.activeFilter === 'free') {
      cardFree.classList.remove('hidden-by-filter');
      cardMain.classList.add('hidden-by-filter');
      cardClub.classList.add('hidden-by-filter');
      catalogCountLabel.textContent = 'Фильтр: Бесплатный старт (1 из 3)';
    } else if (state.activeFilter === 'quest') {
      cardFree.classList.add('hidden-by-filter');
      cardMain.classList.remove('hidden-by-filter');
      cardClub.classList.remove('hidden-by-filter');
      catalogCountLabel.textContent = 'Фильтр: Квест 21 шаг и поток (2 из 3)';
    } else {
      cardFree.classList.remove('hidden-by-filter');
      cardMain.classList.remove('hidden-by-filter');
      cardClub.classList.remove('hidden-by-filter');
      catalogCountLabel.textContent = 'Показано: все 3 материала';
    }
  }

  function renderQuiz() {
    var qBtns = document.querySelectorAll('[data-quiz]');
    for (var i = 0; i < qBtns.length; i++) {
      var key = qBtns[i].getAttribute('data-quiz');
      qBtns[i].classList.remove('active-energy', 'active-work', 'active-bounds');
      if (key === state.quizTopic) {
        qBtns[i].classList.add('active-' + key);
      }
    }
    var info = QUIZ_DATA[state.quizTopic] || QUIZ_DATA.energy;
    var box = document.getElementById('quizResultBox');
    var title = document.getElementById('quizResultTitle');
    var desc = document.getElementById('quizResultDesc');
    var jumpBtn = document.getElementById('quizJumpBtn');

    box.style.background = info.bg;
    title.textContent = info.title;
    desc.textContent = info.desc;
    jumpBtn.textContent = info.btnText;
  }

  function renderWeekTabs() {
    var tabs = document.querySelectorAll('[data-week]');
    for (var i = 0; i < tabs.length; i++) {
      var wk = tabs[i].getAttribute('data-week');
      tabs[i].classList.remove('active-w1', 'active-w2', 'active-w3', 'active-bonuses');
      if (wk === state.activeWeek) {
        tabs[i].classList.add('active-' + wk);
      }
    }
    var data = WEEKS_DATA[state.activeWeek] || WEEKS_DATA.w1;
    document.getElementById('weekPanelTitle').textContent = data.title;
    var listEl = document.getElementById('weekPanelList');
    listEl.innerHTML = '';
    for (var j = 0; j < data.items.length; j++) {
      var li = document.createElement('li');
      li.textContent = data.items[j];
      listEl.appendChild(li);
    }
  }

  function renderKeeper() {
    var btns = document.querySelectorAll('[data-keeper]');
    for (var i = 0; i < btns.length; i++) {
      var k = btns[i].getAttribute('data-keeper');
      btns[i].classList.remove('active-stepa', 'active-aglaya', 'active-kira');
      if (k === state.selectedKeeper) {
        btns[i].classList.add('active-' + k);
      }
    }
    var d = KEEPERS_DATA[state.selectedKeeper] || KEEPERS_DATA.stepa;
    document.getElementById('keeperDetailCard').style.background = d.bg;
    var imgEl = document.getElementById('keeperDetailImg');
    imgEl.src = d.img;
    imgEl.alt = d.alt;

    var badgeEl = document.getElementById('keeperDetailBadge');
    badgeEl.textContent = d.badge;
    badgeEl.style.background = d.badgeColor;

    document.getElementById('keeperDetailName').textContent = d.name;
    document.getElementById('keeperDetailCover').textContent = d.cover;
    document.getElementById('keeperDetailQuote').textContent = d.quote;

    var toolsWrap = document.getElementById('keeperDetailTools');
    toolsWrap.innerHTML = '';
    for (var t = 0; t < d.tools.length; t++) {
      var span = document.createElement('span');
      span.className = 'tool-chip';
      span.textContent = d.tools[t];
      toolsWrap.appendChild(span);
    }

    var secretBox = document.getElementById('keeperSecretBox');
    secretBox.textContent = d.secret;
    secretBox.style.display = state.secretOpen ? 'block' : 'none';
    document.getElementById('secretArrow').textContent = state.secretOpen ? '▴' : '▾';
  }

  function renderStarterModal() {
    var checks = document.querySelectorAll('[data-starter-check]');
    var done = 0;
    for (var i = 0; i < checks.length; i++) {
      var k = checks[i].getAttribute('data-starter-check');
      var val = Boolean(state.starterChecks[k]);
      checks[i].checked = val;
      if (val) done++;
    }
    var notes = document.querySelectorAll('[data-starter-note]');
    for (var n = 0; n < notes.length; n++) {
      var nk = notes[n].getAttribute('data-starter-note');
      if (notes[n].value !== state.starterNotes[nk]) {
        notes[n].value = state.starterNotes[nk] || '';
      }
    }
    document.getElementById('starterProgressBadge').textContent = 'Выполнено шагов: ' + done + ' из 3';
  }

  function openStarterModal() {
    renderStarterModal();
    document.getElementById('starterModal').classList.add('open');
  }

  function closeStarterModal() {
    document.getElementById('starterModal').classList.remove('open');
  }

  document.getElementById('copyBotBtn').addEventListener('click', function () {
    copyTextSafe('https://t.me/SmallSteps_21_Bot');
  });

  var filterBtns = document.querySelectorAll('[data-filter]');
  for (var fIdx = 0; fIdx < filterBtns.length; fIdx++) {
    filterBtns[fIdx].addEventListener('click', function () {
      var chosen = this.getAttribute('data-filter');
      state.activeFilter = chosen;
      renderFilter();
      if (chosen === 'keepers') {
        document.getElementById('keepersSection').scrollIntoView({ behavior: 'smooth' });
      } else {
        document.getElementById('catalogSection').scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  var heroPortraits = document.querySelectorAll('[data-pick-keeper]');
  for (var pIdx = 0; pIdx < heroPortraits.length; pIdx++) {
    heroPortraits[pIdx].addEventListener('click', function () {
      state.selectedKeeper = this.getAttribute('data-pick-keeper');
      state.secretOpen = false;
      renderKeeper();
      document.getElementById('keepersSection').scrollIntoView({ behavior: 'smooth' });
    });
  }

  var quizBtns = document.querySelectorAll('[data-quiz]');
  for (var qIdx = 0; qIdx < quizBtns.length; qIdx++) {
    quizBtns[qIdx].addEventListener('click', function () {
      state.quizTopic = this.getAttribute('data-quiz');
      renderQuiz();
    });
  }

  document.getElementById('quizJumpBtn').addEventListener('click', function () {
    var info = QUIZ_DATA[state.quizTopic] || QUIZ_DATA.energy;
    state.activeFilter = 'all';
    state.activeWeek = info.targetWeek;
    state.selectedKeeper = info.keeper;
    renderFilter();
    renderWeekTabs();
    renderKeeper();
    document.getElementById('cardMainQuest').scrollIntoView({ behavior: 'smooth' });
  });

  var weekBtns = document.querySelectorAll('[data-week]');
  for (var wIdx = 0; wIdx < weekBtns.length; wIdx++) {
    weekBtns[wIdx].addEventListener('click', function () {
      state.activeWeek = this.getAttribute('data-week');
      renderWeekTabs();
    });
  }

  var keeperBtns = document.querySelectorAll('[data-keeper]');
  for (var kIdx = 0; kIdx < keeperBtns.length; kIdx++) {
    keeperBtns[kIdx].addEventListener('click', function () {
      state.selectedKeeper = this.getAttribute('data-keeper');
      state.secretOpen = false;
      renderKeeper();
    });
  }

  document.getElementById('toggleSecretBtn').addEventListener('click', function () {
    state.secretOpen = !state.secretOpen;
    renderKeeper();
  });

  document.getElementById('heroFreeStarterBtn').addEventListener('click', function () {
    openStarterModal();
  });

  document.getElementById('openInteractiveStarterBtn').addEventListener('click', function () {
    openStarterModal();
  });

  document.getElementById('downloadFreePdfBtn').addEventListener('click', function () {
    var host = (window.location && window.location.hostname) ? window.location.hostname.toLowerCase() : '';
    if (host.indexOf('github.io') !== -1) {
      var pdfUrl = new URL('Быстрый_старт_3_дня_RadugaAi_бесплатно.pdf', window.location.href).href;
      window.open(pdfUrl, '_blank', 'noopener,noreferrer');
      showToast('Открываем PDF «Быстрый старт за 3 дня»...');
    } else {
      window.open('https://boosty.to/smallsteps21', '_blank', 'noopener,noreferrer');
      showToast('Открываем блог SmallSteps на Boosty с бесплатным Постом №1');
    }
  });

  document.getElementById('closeModalBtn').addEventListener('click', closeStarterModal);
  document.getElementById('starterModal').addEventListener('click', function (ev) {
    if (ev.target === this) closeStarterModal();
  });

  var activeLegalTab = 'privacy';
  function renderLegalModal() {
    var tabBtns = document.querySelectorAll('[data-legal-tab]');
    for (var i = 0; i < tabBtns.length; i++) {
      var t = tabBtns[i].getAttribute('data-legal-tab');
      tabBtns[i].classList.toggle('active', t === activeLegalTab);
    }
    document.getElementById('legalPrivacyPane').style.display = activeLegalTab === 'privacy' ? 'block' : 'none';
    document.getElementById('legalTermsPane').style.display = activeLegalTab === 'terms' ? 'block' : 'none';
  }

  function openLegalModal(tabName) {
    activeLegalTab = (tabName === 'terms') ? 'terms' : 'privacy';
    renderLegalModal();
    document.getElementById('legalModal').classList.add('open');
  }

  function closeLegalModal() {
    document.getElementById('legalModal').classList.remove('open');
  }

  document.getElementById('openPrivacyBtn').addEventListener('click', function () {
    openLegalModal('privacy');
  });
  document.getElementById('openTermsBtn').addEventListener('click', function () {
    openLegalModal('terms');
  });
  document.getElementById('bannerOpenPrivacyBtn').addEventListener('click', function () {
    openLegalModal('privacy');
  });
  document.getElementById('closeLegalModalBtn').addEventListener('click', closeLegalModal);
  document.getElementById('legalModal').addEventListener('click', function (ev) {
    if (ev.target === this) closeLegalModal();
  });

  var legalTabBtns = document.querySelectorAll('[data-legal-tab]');
  for (var ltIdx = 0; ltIdx < legalTabBtns.length; ltIdx++) {
    legalTabBtns[ltIdx].addEventListener('click', function () {
      activeLegalTab = this.getAttribute('data-legal-tab');
      renderLegalModal();
    });
  }

  var noticeBar = document.getElementById('privacyNoticeBar');
  var noticeAccepted = false;
  try {
    noticeAccepted = localStorage.getItem('smallsteps_notice_ok_v1') === '1';
  } catch (e) {
    noticeAccepted = false;
  }
  if (!noticeAccepted && noticeBar) {
    noticeBar.classList.add('visible');
  }

  document.getElementById('acceptNoticeBtn').addEventListener('click', function () {
    if (noticeBar) noticeBar.classList.remove('visible');
    try {
      localStorage.setItem('smallsteps_notice_ok_v1', '1');
    } catch (e) {
    }
  });

  function checkLegalHash() {
    var h = (window.location && window.location.hash) ? window.location.hash.toLowerCase() : '';
    if (h === '#privacy') openLegalModal('privacy');
    if (h === '#terms') openLegalModal('terms');
  }
  window.addEventListener('hashchange', checkLegalHash);

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') {
      closeStarterModal();
      closeLegalModal();
    }
  });

  var checkInputs = document.querySelectorAll('[data-starter-check]');
  for (var cIdx = 0; cIdx < checkInputs.length; cIdx++) {
    checkInputs[cIdx].addEventListener('change', function () {
      var k = this.getAttribute('data-starter-check');
      state.starterChecks[k] = Boolean(this.checked);
      saveStarterState();
      renderStarterModal();
    });
  }

  var noteInputs = document.querySelectorAll('[data-starter-note]');
  for (var nIdx = 0; nIdx < noteInputs.length; nIdx++) {
    noteInputs[nIdx].addEventListener('input', function () {
      var nk = this.getAttribute('data-starter-note');
      state.starterNotes[nk] = this.value;
      saveStarterState();
    });
  }

  

  renderFilter();
  renderQuiz();
  renderWeekTabs();
  renderKeeper();
  renderStarterModal();
  renderLegalModal();
  checkLegalHash();
})();
