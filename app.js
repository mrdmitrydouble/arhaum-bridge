(function (root) {
  "use strict";

  var CIRCLE_RANK = {
    L0_public: 0,
    L1_community: 1,
    L2_working: 2
  };

  var CIRCLE_LABELS = {
    L0_public: "Открытая витрина для всех",
    L1_community: "Сообщество соавторов Архаума",
    L2_working: "Рабочая группа пилота"
  };

  var CIRCLE_SHORT_LABELS = {
    L0_public: "Открытая витрина",
    L1_community: "Сообщество",
    L2_working: "Рабочая группа"
  };

  var ROLE_LABELS = {
    creator: "Созидатель / автор проекта со смыслом",
    researcher: "Исследователь / учёный (сознание, ИИ, гуманитаристика)",
    investor: "Предприниматель / инвестор / меценат",
    facilitator: "Лидер сообщества / практик форумов и событий"
  };

  var ALLOWED_SHORT_TOKENS = {
    "ии": true
  };

  // Обобщённые примеры стыковок из рабочего прогона (без внешнего fetch и без сырых имён файлов)
  var PILOT_INTERSECTIONS = [
    {
      id: "match-tea-dacha",
      visibility: "L2_working",
      roles: ["creator", "facilitator"],
      keywords: [
        "чай", "чайн", "церемони", "загородн", "дач", "подмосков", "москв",
        "площад", "пространств", "форум", "летн", "встреч", "сообщест"
      ],
      title: "Чайные церемонии и форумы ↔ загородная площадка под Москвой",
      summary: "Живой сценарий активации загородного пространства одного из соавторов для камерных встреч сообщества.",
      nextStep: "Согласовать 1–2 летних слота для тестовой чайной встречи под Москвой.",
      evidence: "рабочая встреча инициаторов, 11.12.2026"
    },
    {
      id: "match-horizons-consciousness",
      visibility: "L1_community",
      roles: ["researcher", "creator"],
      keywords: [
        "сознан", "наук", "научн", "челгу", "горизонт", "цивилизац", "конференц",
        "аркаим", "исслед", "ии", "панел", "стать", "доклад", "kotyol"
      ],
      title: "«Горизонты цивилизации» (27–31.05.2027) ↔ панель ИИ и научный трек сознания",
      summary: "Соединение научного контура ЧелГУ (дедлайн заявок 15.01.2027) и честной дискуссии о сценариях ИИ и изучении сознания.",
      nextStep: "Подготовить аннотацию доклада или панельной дискуссии до 15.01.2027.",
      evidence: "информационное письмо ЧелГУ и рабочая встреча, 11.12.2026"
    },
    {
      id: "match-strategy-onboarding",
      visibility: "L1_community",
      roles: ["creator", "facilitator", "researcher"],
      keywords: [
        "стратег", "личн", "талант", "методик", "практикум", "обучен",
        "ии", "промпт", "вход", "arhaum", "систем", "агент", "ризом"
      ],
      title: "Авторская методика личной стратегии ↔ 5-минутный вход и 2-дневный некоммерческий ИИ-практикум",
      summary: "Быстрое подключение участников через одношаговый промпт и Telegram-чат «Arhaum данные» (по приглашению) для поиска нелинейных пересечений.",
      nextStep: "Скопировать промпт в свой ИИ и передать проверенную карточку координатору пилота.",
      evidence: "рабочая встреча инициаторов, 11.12.2026"
    },
    {
      id: "match-venture-autogyro",
      visibility: "L2_working",
      roles: ["investor", "creator"],
      keywords: [
        "венчур", "инвест", "грант", "автожир", "дрон", "беспилот",
        "аэромобил", "стартап", "техно", "воды", "цех", "финанс", "меценат"
      ],
      title: "Венчурный и грантовый фильтр ↔ пилот беспилотного автожира (отдельно от цеха воды)",
      summary: "Высокорисковые техно-проекты (аэромобильность, дроны) оцениваются по венчурной модели с ~1% выживаемости и не смешиваются с действующим цехом воды.",
      nextStep: "Передать краткое описание техно-проекта или грантового запроса отдельно от традиционных производственных активов.",
      evidence: "рабочая встреча инициаторов, 11.12.2026"
    },
    {
      id: "match-burning-forums",
      visibility: "L0_public",
      roles: ["facilitator", "creator", "investor"],
      keywords: [
        "форум", "burning", "дарен", "фестивал", "город", "живых",
        "возрожден", "творчеств", "рутин", "сообществ", "синхрополис"
      ],
      title: "Синтез форумов и Burning Man ↔ «Возрождение XXI века» и 10 000 живых городов",
      summary: "Непрерывная связка между живыми событиями: ИИ забирает рутину, чтобы высвободить время для совместного творчества.",
      nextStep: "Обозначить одно ближайшее событие или проектную сборку на горизонте 1 года.",
      evidence: "смысловое дополнение «Возрождение XXI века» и встреча 11.12.2026"
    }
  ];

  var PRESETS = {
    tea: {
      role: "facilitator",
      need: "Ищу загородную площадку под Москвой для летних чайных церемоний и камерных форумов соавторов",
      offer: "Опыт проведения чайных церемоний, фасилитации форумов и настройки персональных ИИ-систем",
      circle: "L2_working"
    },
    science: {
      role: "researcher",
      need: "Ищу междисциплинарную площадку и публикацию по научному изучению феномена сознания и сценариям ИИ к маю 2027",
      offer: "Научный доклад с честной рамкой (без приписывания сознания ИИ), модерация панели и образовательный воркшоп",
      circle: "L1_community"
    },
    venture: {
      role: "investor",
      need: "Ищу технологические стартапы в аэромобильности и беспилотниках для трезвого грантового и венчурного пилота",
      offer: "Венчурная и грантовая экспертиза, структуризация стартапа и честная оценка рисков",
      circle: "L2_working"
    }
  };

  var lastGeneratedPrompt = "";

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeText(value) {
    return String(value || "").trim().replace(/\s+/g, " ");
  }

  function tokenize(text) {
    return normalizeText(text)
      .toLowerCase()
      .replace(/[^a-zа-яё0-9\s]/gi, " ")
      .split(/\s+/)
      .filter(function (token) {
        return token.length >= 3 || ALLOWED_SHORT_TOKENS[token] === true;
      });
  }

  function keywordMatches(token, kw) {
    if (token.length <= 3 || kw.length <= 3) {
      return token === kw;
    }
    return token.indexOf(kw) === 0 || kw.indexOf(token) === 0;
  }

  function scoreIntersection(item, role, tokens) {
    var keywordScore = 0;
    for (var i = 0; i < item.keywords.length; i += 1) {
      var kw = item.keywords[i];
      for (var j = 0; j < tokens.length; j += 1) {
        if (keywordMatches(tokens[j], kw)) {
          keywordScore += 2;
          break;
        }
      }
    }
    if (keywordScore === 0) {
      return 0;
    }
    if (item.roles.indexOf(role) !== -1) {
      return keywordScore + 1;
    }
    return keywordScore;
  }

  function pluralizeMatches(count) {
    var mod10 = count % 10;
    var mod100 = count % 100;
    if (mod10 === 1 && mod100 !== 11) {
      return "релевантное пересечение";
    }
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) {
      return "релевантных пересечения";
    }
    return "релевантных пересечений";
  }

  function buildAiPrompt(roleLabel, needText, offerText, circle) {
    var safeCircle = CIRCLE_RANK.hasOwnProperty(circle) ? circle : "L1_community";
    return [
      "Ты помогаешь мне подготовить компактную машиночитаемую карточку моих целей, ресурсов и запросов для равноправного сопоставления с другими участниками пилота «Архаум × Ризома».",
      "",
      "Мои вводные из 5-минутного компаса:",
      "- Роль: " + roleLabel,
      "- Главный замысел / что ищу: " + needText,
      "- Главный ресурс / чем готов(а) делиться: " + offerText,
      "- Выбранный круг доступа: " + safeCircle,
      "",
      "Опирайся на то, что уже знаешь обо мне из нашей переписки и памяти (или сначала задай мне 2–3 коротких уточняющих вопроса, если контекста мало).",
      "",
      "Жёсткие правила приватности:",
      "1. НЕ включай медицинские данные, личные конфликты, закрытые суммы/сделки, пароли и личные контакты третьих лиц без их согласия.",
      "2. Пометь пункты выбранным уровнем доступа (" + safeCircle + ") или более открытым (L1_community).",
      "3. Если какие-то имена, даты или цифры неточны — добавь пометку (требует уточнения).",
      "4. Доступные category: material (площадки/оборудование), expertise (навыки/наука), network (связи/сообщества), capital (гранты/инвестиции), creative_ritual (встречи/практики), data_ai (ИИ-системы/промпты).",
      "5. Выдай результат СТРОГО в формате Markdown ниже (без лишних пояснений до или после):",
      "",
      "# Анкета участника: <Моё имя или публичный псевдоним>",
      "- id: <короткий_латинский_идентификатор>",
      "- Роль: " + roleLabel,
      "- Круг доступа: " + safeCircle,
      "- Горизонт: <1y | 5y | 50y>",
      "",
      "## Кратко о себе",
      "<2–3 спокойных предложения: что для меня сейчас главное и в чём мой творческий/профессиональный вектор.>",
      "",
      "## Цели и направления",
      "- [visibility: " + safeCircle + "] <Цель 1> | теги: <тег1, тег2, тег3>",
      "- [visibility: " + safeCircle + "] <Цель 2> | теги: <тег1, тег2, тег3>",
      "",
      "## Что могу дать (Предложения / Offers)",
      "- [category: <material|expertise|network|capital|creative_ritual|data_ai> | visibility: " + safeCircle + "] " + offerText + " | теги: <тег1, тег2, тег3>",
      "",
      "## Что ищу (Запросы / Needs)",
      "- [category: <material|expertise|network|capital|creative_ritual|data_ai> | visibility: " + safeCircle + "] " + needText + " | теги: <тег1, тег2, тег3>",
      "",
      "## Ограничения и границы",
      "- <Что точно не в моём профиле или какие данные не передаём>"
    ].join("\n");
  }

  function evaluateCompass(role, needText, offerText, circle) {
    var safeRole = ROLE_LABELS.hasOwnProperty(role) ? role : "creator";
    var roleLabel = ROLE_LABELS[safeRole];
    var safeCircle = CIRCLE_RANK.hasOwnProperty(circle) ? circle : "L1_community";
    var circleRank = CIRCLE_RANK[safeCircle];
    var circleLabel = CIRCLE_LABELS[safeCircle];
    var circleShortLabel = CIRCLE_SHORT_LABELS[safeCircle];
    var tokens = tokenize(needText + " " + offerText);

    var rankedVisible = [];
    var hiddenItems = [];

    for (var i = 0; i < PILOT_INTERSECTIONS.length; i += 1) {
      var item = PILOT_INTERSECTIONS[i];
      var itemRank = CIRCLE_RANK[item.visibility];
      var itemScore = scoreIntersection(item, safeRole, tokens);

      if (itemScore === 0) {
        continue;
      }
      if (itemRank <= circleRank) {
        rankedVisible.push({ item: item, score: itemScore });
      } else {
        hiddenItems.push(item);
      }
    }

    rankedVisible.sort(function (a, b) {
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      return a.item.id.localeCompare(b.item.id);
    });

    return {
      roleLabel: roleLabel,
      circle: safeCircle,
      circleLabel: circleLabel,
      circleShortLabel: circleShortLabel,
      topMatches: rankedVisible.slice(0, 2),
      hiddenItems: hiddenItems,
      prompt: buildAiPrompt(roleLabel, needText, offerText, safeCircle)
    };
  }

  function runCompass() {
    var roleEl = document.getElementById("compass-role");
    var needEl = document.getElementById("compass-need");
    var offerEl = document.getElementById("compass-offer");
    var circleEl = document.getElementById("compass-circle");
    var outputEl = document.getElementById("compass-output");

    if (!roleEl || !needEl || !offerEl || !circleEl || !outputEl) {
      return;
    }

    var needText = normalizeText(needEl.value);
    var offerText = normalizeText(offerEl.value);

    if (!needText || !offerText) {
      lastGeneratedPrompt = "";
      outputEl.innerHTML =
        '<div class="compass-notice">' +
          "Опишите ваш запрос и ресурс хотя бы в одном предложении или выберите быстрый пример выше." +
        "</div>";
      return;
    }

    var result = evaluateCompass(roleEl.value, needText, offerText, circleEl.value);
    lastGeneratedPrompt = result.prompt;

    var matchesHtml = "";
    if (result.topMatches.length > 0) {
      matchesHtml = result.topMatches.map(function (entry) {
        var m = entry.item;
        var badgeLabel = CIRCLE_SHORT_LABELS[m.visibility] || m.visibility;
        return (
          '<div class="compass-match-item">' +
            "<strong>" + escapeHtml(m.title) + "</strong>" +
            "<div><small>Доступ: " + escapeHtml(badgeLabel) + " · Источник: " + escapeHtml(m.evidence) + "</small></div>" +
            "<p>" + escapeHtml(m.summary) + "</p>" +
            "<p><strong>Следующий шаг:</strong> " + escapeHtml(m.nextStep) + "</p>" +
          "</div>"
        );
      }).join("");
    } else {
      matchesHtml =
        '<div class="compass-notice">' +
          "Прямых совпадений по вашим словам среди 5 демо-примеров не найдено — но ваш профиль и промпт уже готовы для реального поиска по базе участников." +
        "</div>";
    }

    var noticeHtml = "";
    if (result.hiddenItems.length > 0) {
      var hiddenCirclesSeen = {};
      var hiddenCircleNames = [];
      for (var k = 0; k < result.hiddenItems.length; k += 1) {
        var vis = result.hiddenItems[k].visibility;
        if (!hiddenCirclesSeen[vis]) {
          hiddenCirclesSeen[vis] = true;
          hiddenCircleNames.push("«" + (CIRCLE_SHORT_LABELS[vis] || vis) + "»");
        }
      }
      var hiddenCount = result.hiddenItems.length;
      noticeHtml =
        '<div class="compass-notice">' +
          "Сработал фильтр кругов доверия: скрыто " + String(hiddenCount) + " " +
          pluralizeMatches(hiddenCount) + " (" + escapeHtml(hiddenCircleNames.join(", ")) + ") " +
          "при выбранном уровне «" + escapeHtml(result.circleShortLabel) + "»." +
        "</div>";
    }

    outputEl.innerHTML =
      "<h4>1. Ваш черновик карточки</h4>" +
      "<p><strong>Роль:</strong> " + escapeHtml(result.roleLabel) + "<br>" +
      "<strong>Круг доверия:</strong> " + escapeHtml(result.circleLabel) + "<br>" +
      "<strong>Ищу:</strong> " + escapeHtml(needText) + "<br>" +
      "<strong>Могу дать:</strong> " + escapeHtml(offerText) + "</p>" +
      "<h4>2. Подходящие пересечения из пилота</h4>" +
      matchesHtml +
      noticeHtml +
      "<h4>3. Готовый промпт для вашего ИИ</h4>" +
      "<pre>" + escapeHtml(lastGeneratedPrompt) + "</pre>" +
      '<div class="compass-next-steps">' +
        "<h4>Что дальше (2 простых шага)</h4>" +
        "<ol>" +
          "<li><strong>Локально в браузере:</strong> это только предпросмотр — ваши ответы никуда не отправляются.</li>" +
          "<li><strong>В вашем ИИ и лично координатору:</strong> скопируйте промпт в ChatGPT, Perplexity, Gemini или Claude, проверьте готовую карточку глазами и отправьте её <strong>лично человеку, приславшему приглашение, или координатору пилота</strong> (закрытые рабочие карточки не кидайте в общий чат).</li>" +
        "</ol>" +
      "</div>";
  }

  function copyTextWithFeedback(text, statusEl, emptyMessage) {
    if (!text) {
      if (statusEl) {
        statusEl.textContent = emptyMessage || "Сначала заполните запрос и ресурс или выберите быстрый пример.";
      }
      return;
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(function () {
        if (statusEl) {
          statusEl.textContent = "Скопировано в буфер обмена.";
        }
      }, function () {
        fallbackCopy(text, statusEl);
      });
    } else {
      fallbackCopy(text, statusEl);
    }
  }

  function fallbackCopy(text, statusEl) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      if (statusEl) {
        statusEl.textContent = ok
          ? "Скопировано в буфер обмена."
          : "Не удалось скопировать автоматически — выделите текст вручную.";
      }
    } catch (err) {
      if (statusEl) {
        statusEl.textContent = "Выделите текст вручную для копирования.";
      }
    }
  }

  function init() {
    var form = document.getElementById("compass-form");
    var copyPromptBtn = document.getElementById("copy-prompt-btn");
    var copyStatus = document.getElementById("copy-status");
    var presetButtons = document.querySelectorAll(".preset-btn");

    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (copyStatus) {
          copyStatus.textContent = "";
        }
        runCompass();
      });
    }

    for (var i = 0; i < presetButtons.length; i += 1) {
      presetButtons[i].addEventListener("click", function () {
        var key = this.getAttribute("data-preset");
        var preset = PRESETS[key];
        if (!preset) {
          return;
        }
        var roleEl = document.getElementById("compass-role");
        var needEl = document.getElementById("compass-need");
        var offerEl = document.getElementById("compass-offer");
        var circleEl = document.getElementById("compass-circle");

        if (roleEl) roleEl.value = preset.role;
        if (needEl) needEl.value = preset.need;
        if (offerEl) offerEl.value = preset.offer;
        if (circleEl) circleEl.value = preset.circle;

        if (copyStatus) {
          copyStatus.textContent = "";
        }
        runCompass();
      });
    }

    if (copyPromptBtn) {
      copyPromptBtn.addEventListener("click", function () {
        if (!lastGeneratedPrompt) {
          runCompass();
        }
        copyTextWithFeedback(lastGeneratedPrompt, copyStatus);
      });
    }

    var copyPreambleBtn = document.getElementById("copy-preamble-btn");
    var preambleQuote = document.getElementById("preamble-quote");
    var preambleStatus = document.getElementById("preamble-copy-status");

    if (copyPreambleBtn && preambleQuote) {
      copyPreambleBtn.addEventListener("click", function () {
        copyTextWithFeedback(normalizeText(preambleQuote.innerText || preambleQuote.textContent), preambleStatus);
      });
    }

    var copyStaticBtn = document.getElementById("copy-static-prompt-btn");
    var staticPromptEl = document.getElementById("static-intake-prompt");
    var staticStatus = document.getElementById("static-prompt-status");

    if (copyStaticBtn && staticPromptEl) {
      copyStaticBtn.addEventListener("click", function () {
        copyTextWithFeedback(staticPromptEl.textContent, staticStatus);
      });
    }
  }

  var api = {
    CIRCLE_RANK: CIRCLE_RANK,
    PILOT_INTERSECTIONS: PILOT_INTERSECTIONS,
    tokenize: tokenize,
    scoreIntersection: scoreIntersection,
    pluralizeMatches: pluralizeMatches,
    buildAiPrompt: buildAiPrompt,
    evaluateCompass: evaluateCompass
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  root.__arhaumCompass = api;

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  }
})(typeof globalThis !== "undefined" ? globalThis : window);
