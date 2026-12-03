/*
 * First-day plan suggestions, ported from the Inflection Point app's
 * FirstDayPlanSuggester (native/App/FirstDayPlanSuggester.swift, Build 27,
 * source 6c679679). Same themes, quests, prompts and fallbacks, so the same
 * answers give the same plan as the app.
 *
 * One deliberate addition, marked "Short-answer rule" below: a single-word
 * answer such as "Gym" or "Sleep" gets a clean goal or question instead of
 * echoing the bare word. The Build 28 app plan adopts the same rule.
 *
 * Runs entirely in the browser. Nothing here touches the network or storage.
 */
(function (root) {
  "use strict";

  var LETTER = /\p{L}/u;
  var LETTER_OR_NUMBER = /[\p{L}\p{N}]/u;
  var NEWLINE = /[\n\r\u000B\u000C\u0085\u2028\u2029]/;

  function chars(text) { return Array.from(text); }
  function hasLetter(text) { return LETTER.test(text); }
  function isLetter(ch) { return LETTER.test(ch); }
  function count(text) { return chars(text).length; }
  function trimWS(text) { return text.replace(/^[\s\u0085]+|[\s\u0085]+$/gu, ""); }
  function trimSet(text, set) {
    var c = chars(text), start = 0, end = c.length;
    while (start < end && set.indexOf(c[start]) !== -1) start++;
    while (end > start && set.indexOf(c[end - 1]) !== -1) end--;
    return c.slice(start, end).join("");
  }
  function dropFirst(text, n) { return chars(text).slice(n).join(""); }
  function hasPrefix(text, prefix) { return text.indexOf(prefix) === 0; }

  /** Spaces and tabs collapse to one space; the result is trimmed. */
  function collapsed(text) {
    return trimWS(text.split(/[ \t]/).filter(function (p) { return p.length > 0; }).join(" "));
  }

  /** Lowercased, typographic apostrophes straightened, same character count. */
  function normalized(text) {
    return chars(text).map(function (ch) {
      if (ch === "’" || ch === "‘") return "'";
      var lower = ch.toLowerCase();
      return count(lower) === 1 ? lower : ch;
    }).join("");
  }

  function firstSentence(text) {
    var out = [], previous = null, c = chars(text);
    for (var i = 0; i < c.length; i++) {
      var ch = c[i];
      if (NEWLINE.test(ch)) break;
      if (ch === " " && previous !== null && ".!?".indexOf(previous) !== -1) break;
      out.push(ch);
      previous = ch;
    }
    return trimWS(out.join(""));
  }

  function words(text) {
    return normalized(text).split(/[^\p{L}\p{N}']+/u).filter(function (w) { return w.length > 0; });
  }

  function statement(rest, leading) {
    leading = leading || "";
    var trimmed = trimWS(trimSet(trimWS(rest), ".!?…"));
    if (!hasLetter(trimmed)) return null;
    var body;
    if (leading === "") {
      var c = chars(trimmed);
      body = c[0].toUpperCase() + c.slice(1).join("");
    } else {
      body = leading + trimmed;
    }
    return body + ".";
  }

  // ---- Themes (identical to the app) ------------------------------------
  // `goal` and `prompt` are used only by the short-answer rule.
  var THEMES = [
    { home: "health", goal: "Build energy and strength through regular movement.",
      prompt: "What made it easier or harder to move today?",
      keywords: ["walk*", "run", "running", "jog*", "exercis*", "workout*", "work out", "working out", "gym",
        "movement", "moving", "steps", "stretch*", "yoga", "swim*", "cycl*", "bike", "biking",
        "fitness", "fit", "sedentary", "strength", "stronger", "active"],
      quests: ["Take a ten-minute walk after lunch.",
        "Put my shoes by the door and walk to the end of the street.",
        "Stretch for five minutes before I sit back down."] },
    { home: "health", goal: "Sleep well and wake up rested most days.",
      prompt: "What helped or got in the way of winding down tonight?",
      keywords: ["sleep*", "bed", "bedtime", "tired", "exhaust*", "rested", "insomnia", "stay up", "staying up", "late nights"],
      quests: ["Charge my phone outside the bedroom tonight.",
        "Set a wind-down alarm for 30 minutes before bed.",
        "Be in bed ten minutes earlier than last night."] },
    { home: "health", goal: "Eat in a way that gives me steady energy.",
      prompt: "Which meal today left me feeling better, and why?",
      keywords: ["eat*", "food", "diet", "sugar", "snack*", "cook*", "meal*", "weight", "junk", "takeout", "nutrition", "water"],
      quests: ["Drink a glass of water before each meal today.",
        "Plan tomorrow's lunch before I go to bed.",
        "Add one serving of vegetables to dinner."] },
    { home: "wealth", goal: "Build a financial routine I can stick with.",
      prompt: "Which choice today supported the financial future I want?",
      keywords: ["money", "debt*", "spend*", "saving*", "save", "budget*", "financ*", "bills", "invest*", "broke",
        "paycheck", "income", "credit card", "loan*", "afford"],
      quests: ["Spend ten minutes reviewing this week's spending.",
        "Write down every purchase I make today.",
        "Check my account balances and write them down."] },
    { home: "wealth", goal: "Do work that matters and grows my options.",
      prompt: "What did I move forward at work today that actually mattered?",
      keywords: ["job", "career", "boss", "business", "client*", "promotion", "startup", "freelanc*", "resume",
        "interview*", "customers", "colleagues", "coworkers", "office", "my work", "at work",
        "meaningful work", "work i", "work that", "side project"],
      quests: ["Spend ten minutes on the one work task that matters most.",
        "Write down the next step toward the work I want.",
        "Send one message that moves an opportunity forward."] },
    { home: "relationships", goal: "Make regular time for the people I care about.",
      prompt: "How did making time to connect change my day?",
      keywords: ["friend*", "family", "partner", "wife", "husband", "kids", "children", "son", "daughter", "mom",
        "mum", "dad", "parent*", "girlfriend", "boyfriend", "marriage", "lonely", "loneliness", "connect*",
        "relationship*", "people i love", "people who matter", "dating", "distant"],
      quests: ["Send a thoughtful message to someone I care about.",
        "Ask one person how they are and listen without my phone.",
        "Plan one small thing to do with someone this week."] },
    { home: "mind", goal: "Spend my attention on what matters to me.",
      prompt: "When did I reach for my phone today, and what was I avoiding?",
      keywords: ["phone", "scroll*", "doomscroll*", "screen*", "social media", "instagram", "tiktok", "youtube",
        "netflix", "twitter", "reddit", "distract*", "notifications", "gaming", "feed", "feeds"],
      quests: ["Put my phone in another room for 30 minutes this evening.",
        "Turn off notifications for one app that pulls me in.",
        "Do one thing I care about before I open any feed today."] },
    { home: "mind", goal: "Build a routine that helps me think clearly.",
      prompt: "What helped me feel more present today?",
      keywords: ["overwhelm*", "stress*", "anxi*", "worr*", "calm", "present", "peace*", "meditat*", "mindful*",
        "focus*", "clarity", "overthink*", "burnout", "burned out", "burnt out"],
      quests: ["Spend five minutes writing down what's on my mind.",
        "Take ten slow breaths before my next task.",
        "Choose one thing to finish today and write it on paper."] },
    { home: "craft", goal: "Write regularly and finish what I start.",
      prompt: "What did I write today, and what made it easier to start?",
      keywords: ["writ*", "book", "novel", "essay*", "blog", "poem*", "newsletter", "draft*"],
      quests: ["Write for ten minutes before I open messages.",
        "Draft one rough paragraph.",
        "Outline the next piece in five bullet points."] },
    { home: "craft", goal: "Make regular progress on work that matters to me.",
      prompt: "What moved forward when I made time for my craft?",
      keywords: ["draw*", "paint*", "music", "song*", "guitar", "piano", "design*", "code", "coding", "film",
        "photo*", "podcast", "art", "craft", "creat*", "publish*", "practice", "practise", "ship", "finish work"],
      quests: ["Practice for ten minutes before I check messages.",
        "Open the project and finish one small piece.",
        "Set out what I need so I can start tomorrow in one minute."] },
    { home: "craft", goal: "Keep learning a little every day.",
      prompt: "What did I learn today, and how will I use it?",
      keywords: ["learn*", "study*", "read", "reading", "course*", "language", "skill*", "class", "classes", "degree", "exam*"],
      quests: ["Read for ten minutes today.",
        "Study one small topic for ten minutes and write down one thing I learned.",
        "Choose the next lesson and set it out for tomorrow."] },
    { home: null, goal: "Start the things that matter before I talk myself out of them.",
      prompt: "What did I start today that I had been putting off?",
      keywords: ["procrastinat*", "putting off", "put off", "postpon*", "avoid*", "delay*", "stall*", "never start",
        "never finish", "unfinished", "drift*", "lazy", "laziness"],
      quests: ["Set a ten-minute timer and start the thing I've been putting off.",
        "Write down the very next step for the thing I keep avoiding.",
        "Do the two-minute version of the task I've been delaying."] }
  ];

  var FALLBACKS = {
    health: { goal: "Build energy and strength through regular movement.",
      quests: ["Take a ten-minute walk after lunch.", "Drink a glass of water before each meal today.",
        "Be in bed ten minutes earlier than last night."],
      prompt: "What made it easier or harder to move today?" },
    wealth: { goal: "Build a financial routine I can stick with.",
      quests: ["Spend ten minutes reviewing today's spending.", "Spend ten minutes on the one work task that matters most.",
        "Write down the next step toward the work I want."],
      prompt: "Which choice today supported the financial future I want?" },
    relationships: { goal: "Make regular time for the people I care about.",
      quests: ["Send a thoughtful message to someone I care about.", "Ask one person how they are and listen without my phone.",
        "Plan one small thing to do with someone this week."],
      prompt: "How did making time to connect change my day?" },
    mind: { goal: "Build a routine that helps me think clearly.",
      quests: ["Spend five minutes writing down what's on my mind.", "Take ten slow breaths before my next task.",
        "Put my phone in another room for 30 minutes this evening."],
      prompt: "What helped me feel more present today?" },
    craft: { goal: "Make regular progress on work that matters to me.",
      quests: ["Spend ten minutes on one small piece of meaningful work.", "Open the project and finish one small piece.",
        "Set out what I need so I can start tomorrow in one minute."],
      prompt: "What moved forward when I made time for my craft?" }
  };
  var DEFAULT_FALLBACK = { goal: "Make steady progress toward the life I want.",
    quests: ["Take one ten-minute step toward my direction.", "Write down the very next step toward my direction.",
      "Tell one person what I am working toward."],
    prompt: "What did today's step teach me about my direction?" };

  function fallback(category) { return FALLBACKS[category] || DEFAULT_FALLBACK; }

  function matchingThemes(text) {
    var w = words(text);
    if (w.length === 0) return [];
    var phrase = " " + w.join(" ") + " ";
    var set = {};
    w.forEach(function (x) { set[x] = true; });
    var out = [];
    THEMES.forEach(function (theme, index) {
      var hit = theme.keywords.some(function (keyword) {
        if (keyword.indexOf(" ") !== -1) return phrase.indexOf(" " + keyword + " ") !== -1;
        if (keyword.charAt(keyword.length - 1) === "*") {
          var stem = keyword.slice(0, -1);
          return w.some(function (x) { return hasPrefix(x, stem); });
        }
        return set[keyword] === true;
      });
      if (hit) out.push(index);
    });
    return out;
  }

  // ---- Short-answer rule (web addition, adopted for Build 28) -----------
  /** Scripts written without spaces between words; a "single word" there can be a whole sentence. */
  var UNSPACED = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}\p{Script=Lao}\p{Script=Khmer}\p{Script=Myanmar}]/u;
  /** A one-word answer such as "Gym": a single space-separated word. */
  function isSingleWord(text) {
    var t = trimWS(trimSet(collapsed(text), ".!?\u2026,;:"));
    return t.length > 0 && t.indexOf(" ") === -1 && LETTER_OR_NUMBER.test(t) && !UNSPACED.test(t);
  }
  /** The best theme for a one-word answer: one in the chosen area first. */
  function shortAnswerTheme(text, category) {
    var matched = matchingThemes(text);
    var home = matched.filter(function (i) { return THEMES[i].home === category; });
    var index = home.length ? home[0] : (matched.length ? matched[0] : -1);
    return index === -1 ? null : THEMES[index];
  }

  // ---- Goal ---------------------------------------------------------------
  function goal(category, vision) {
    var text = collapsed(vision);
    if (!hasLetter(text)) return fallback(category).goal;
    if (isSingleWord(text)) {
      var theme = shortAnswerTheme(text, category);
      return theme ? theme.goal : fallback(category).goal;
    }
    var sentence = firstSentence(text);
    var lowered = normalized(sentence);
    var body = sentence;
    var i, prefix, result;

    var wishes = ["i want to be able to ", "i'd like to be able to ", "i would like to be able to ",
      "i want to ", "i'd like to ", "i would like to ", "i hope to ", "i need to ",
      "i wish to ", "i'm going to ", "i am going to ", "i will ", "i'll ",
      "my goal is to ", "my direction is to ", "to "];
    for (i = 0; i < wishes.length; i++) {
      prefix = wishes[i];
      if (hasPrefix(lowered, prefix)) { result = statement(dropFirst(body, count(prefix))); return result === null ? text : result; }
    }
    var beings = ["i am ", "i'm "];
    for (i = 0; i < beings.length; i++) {
      prefix = beings[i];
      if (hasPrefix(lowered, prefix)) { result = statement(dropFirst(body, count(prefix)), "Be "); return result === null ? text : result; }
    }
    var haves = ["i want ", "i'd like ", "i would like ", "i need "];
    var pronouns = ["it", "them", "him", "her", "us", "you", "this", "that", "these", "those", "everyone", "someone"];
    for (i = 0; i < haves.length; i++) {
      prefix = haves[i];
      if (hasPrefix(lowered, prefix)) {
        var rest = dropFirst(body, count(prefix));
        var ws = normalized(rest).split(" ").filter(function (x) { return x.length > 0; });
        var first = ws[0];
        // Swift: guard first, not a pronoun, and no "to" among words 2–4; else `break`.
        if (first === undefined || pronouns.indexOf(first) !== -1 || ws.slice(0, 4).slice(1).indexOf("to") !== -1) break;
        result = statement(rest, "Have ");
        return result === null ? text : result;
      }
    }
    if (hasPrefix(lowered, "i ")) {
      var restI = dropFirst(body, 2);
      var second = normalized(restI).split(" ").filter(function (x) { return x.length > 0; })[0] || "";
      var unsuitable = ["don't", "do", "can't", "cannot", "can", "won't", "wouldn't", "shouldn't", "didn't",
        "wasn't", "was", "were", "had", "think", "guess", "just", "really", "also", "still",
        "wish", "hope", "want", "need", "would", "could", "should", "might", "may"];
      if (second.length > 0 && chars(second).every(isLetter) && unsuitable.indexOf(second) === -1) {
        result = statement(restI);
        return result === null ? text : result;
      }
    }
    return count(text) <= 120 ? text : sentence;
  }

  // ---- Quest options ------------------------------------------------------
  function questOptions(category, antiVision, vision) {
    var visionThemes = matchingThemes(vision);
    var antiThemes = matchingThemes(antiVision);
    var ordered = []
      .concat(visionThemes.filter(function (i) { return THEMES[i].home === category; }))
      .concat(antiThemes.filter(function (i) { return THEMES[i].home === category; }))
      .concat(antiThemes.filter(function (i) { return THEMES[i].home !== category; }))
      .concat(visionThemes.filter(function (i) { return THEMES[i].home !== category; }));
    var order = [];
    ordered.forEach(function (i) { if (order.indexOf(i) === -1) order.push(i); });
    var matched = order.slice(0, 3).map(function (i) { return THEMES[i].quests; });
    var general = fallback(category).quests;
    var options = [];
    function add(candidates) {
      candidates.forEach(function (c) {
        if (c !== undefined && options.length < 3 && options.indexOf(c) === -1) options.push(c);
      });
    }
    add(matched.map(function (q) { return q[0]; }));
    add(matched.map(function (q) { return q[1]; }));
    add(general);
    add(matched.map(function (q) { return q[2]; }));
    return options;
  }

  // ---- Reflection prompt --------------------------------------------------
  function reflectionPrompt(category, antiVision) {
    var text = collapsed(antiVision);
    if (!hasLetter(text)) return fallback(category).prompt;
    if (isSingleWord(text)) {
      var theme = shortAnswerTheme(text, category);
      return theme ? theme.prompt : fallback(category).prompt;
    }
    var sentence = trimWS(trimSet(firstSentence(text), ".!?…"));
    if (!(count(sentence) <= 110 && hasLetter(sentence))) {
      return "Where did the pattern I want to change show up today, and what did I do differently?";
    }
    var lowered = normalized(sentence);
    var body = sentence;
    var prefixes = ["i don't want to keep on ", "i do not want to keep on ", "i don't want to keep ", "i do not want to keep ",
      "i don't want another year of ", "i do not want another year of ", "i don't want to spend another year ",
      "i want to stop ", "i need to stop ", "i have to stop ", "i can't stop ", "i cannot stop ",
      "i'm tired of ", "i am tired of ", "i'm sick of ", "i am sick of ", "i'm done ", "i am done ",
      "i spend too much time ", "i waste too much time ", "i'm always ", "i am always ",
      "i always end up ", "i end up ", "i keep on ", "i keep ", "no more ", "stop "];
    var nouns = ["nothing", "something", "everything", "anything", "morning", "evening", "spring", "string", "thing"];
    for (var i = 0; i < prefixes.length; i++) {
      var prefix = prefixes[i];
      if (hasPrefix(lowered, prefix)) {
        var rest = dropFirst(body, count(prefix));
        var first = normalized(rest).split(" ").filter(function (x) { return x.length > 0; })[0] || "";
        if (!(count(first) >= 5 && /ing$/.test(first) && nouns.indexOf(first) === -1)) break;
        return "Today, did I keep " + rest + "? What helped me do something different?";
      }
    }
    return "I'm moving away from this: “" + sentence + ".” Where did I notice it today, and what did I do differently?";
  }

  function suggestion(category, antiVision, vision) {
    return { goal: goal(category, vision),
      questOptions: questOptions(category, antiVision, vision),
      reflectionPrompt: reflectionPrompt(category, antiVision) };
  }

  /** The answer minimum used by the reset tool and planned for Build 28. */
  var MINIMUM_ANSWER_LENGTH = 3;
  function isLongEnough(answer) { return count(trimWS(answer)) >= MINIMUM_ANSWER_LENGTH; }

  root.IPSuggester = {
    suggestion: suggestion, goal: goal, questOptions: questOptions, reflectionPrompt: reflectionPrompt,
    isLongEnough: isLongEnough, MINIMUM_ANSWER_LENGTH: MINIMUM_ANSWER_LENGTH,
    _isSingleWord: isSingleWord
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
