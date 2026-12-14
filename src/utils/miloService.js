import knowledge from "../data/assistantKnowledge.json";

const WMO_LABELS = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Foggy",
  48: "Rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  61: "Light rain",
  63: "Moderate rain",
  65: "Heavy rain",
  71: "Light snow",
  73: "Moderate snow",
  75: "Heavy snow",
  80: "Rain showers",
  81: "Moderate rain showers",
  82: "Heavy rain showers",
  95: "Thunderstorm",
};

const STOP_WORDS = new Set([
  "the", "in", "for", "of", "at", "now", "today", "tomorrow", "currently", "right", "please",
  "me", "tell", "what", "whats", "what's", "is", "are", "it", "like", "check", "current",
  "weather", "temperature", "temp", "forecast", "time", "clock", "date", "local", "live",
  "mausam", "tapman", "samay", "waqt", "abhi", "ka", "ki", "ke", "mein", "me", "kya", "hai",
  "havaman", "nu", "chhe", "kese", "aaj", "હવામાન", "તાપમાન", "સમય", "આજે", "કેવું", "છે", "નુ", "નું",
  "मौसम", "तापमान", "समय", "आज", "क्या", "है", "का", "में", "अभी",
]);

const PLACE_ALIASES = {
  india: "New Delhi",
  bharat: "New Delhi",
  uk: "London",
  usa: "New York",
  us: "New York",
  uae: "Dubai",
  amdavad: "Ahmedabad",
};

const NON_ASCII_CITY_STEMS = [
  ["અમદાવાદ", "Ahmedabad"],
  ["સુરત", "Surat"],
  ["વડોદરા", "Vadodara"],
  ["રાજકોટ", "Rajkot"],
  ["ગાંધીનગર", "Gandhinagar"],
  ["મુંબઈ", "Mumbai"],
  ["દિલ્હી", "New Delhi"],
  ["બેંગલોર", "Bengaluru"],
  ["લંડન", "London"],
  ["અમેરિકા", "New York"],
  ["अहमदाबाद", "Ahmedabad"],
  ["सूरत", "Surat"],
  ["वडोदरा", "Vadodara"],
  ["राजकोट", "Rajkot"],
  ["मुंबई", "Mumbai"],
  ["दिल्ली", "New Delhi"],
  ["बेंगलुरु", "Bengaluru"],
  ["लंदन", "London"],
];

function extractCityFromQuestion(question, history = []) {
  for (const [stem, canonical] of NON_ASCII_CITY_STEMS) {
    if (question.includes(stem)) return canonical;
  }
  const cleaned = question.replace(/[?!.,।]+/g, " ").trim();
  const prepMatch = cleaned.match(
    /\b(?:in|at|for|of|from|about|mein|me|ka|nu|નું|માં)\s+([A-Za-z][A-Za-z\s-]{1,40})$/i,
  );
  if (prepMatch?.[1]) {
    const candidate = prepMatch[1]
      .split(/\s+/)
      .filter((w) => !STOP_WORDS.has(w.toLowerCase()))
      .join(" ")
      .trim();
    if (candidate) return PLACE_ALIASES[candidate.toLowerCase()] || candidate;
  }

  const tokens = cleaned
    .split(/\s+/)
    .filter((w) => !STOP_WORDS.has(w.toLowerCase()) && /^[A-Za-z-]+$/.test(w));
  if (tokens.length >= 1 && tokens.length <= 3) {
    const joined = tokens.join(" ");
    return PLACE_ALIASES[joined.toLowerCase()] || joined;
  }

  if (/\b(there|tomorrow|aaj|kal|time too|local time)\b/i.test(cleaned) && Array.isArray(history)) {
    for (let i = history.length - 1; i >= 0; i--) {
      const text = String(history[i]?.text || "");
      const locMatch = text.match(/\*\*([A-Z][A-Za-z\s-]+),\s*[A-Za-z\s-]+(?:,\s*[A-Za-z\s-]+)?\*\*/);
      if (locMatch?.[1]) return locMatch[1].trim();
    }
  }
  return null;
}

export async function fetchLiveWeatherAndTime(cityQuery, signal) {
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityQuery)}&count=1&language=en&format=json`;
  const geoRes = await fetch(geoUrl, { signal });
  if (!geoRes.ok) throw new Error("Geocoding unavailable");
  const geoJson = await geoRes.json();
  const place = geoJson?.results?.[0];
  if (!place) {
    return { notFound: true, query: cityQuery };
  }

  const wxUrl = `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,weather_code&forecast_days=3&timezone=auto`;
  const wxRes = await fetch(wxUrl, { signal });
  if (!wxRes.ok) throw new Error("Weather forecast unavailable");
  const wx = await wxRes.json();

  const tz = wx.timezone || place.timezone || "UTC";
  const nowStr = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(new Date());

  const cur = wx.current || {};
  const daily = wx.daily || {};
  const label = [place.name, place.admin1, place.country].filter(Boolean).join(", ");
  const condition = WMO_LABELS[cur.weather_code] || `Weather code ${cur.weather_code}`;

  const forecastRows = (daily.time || []).slice(0, 3).map((d, idx) => ({
    date: d,
    condition: WMO_LABELS[daily.weather_code?.[idx]] || "Variable",
    minC: daily.temperature_2m_min?.[idx],
    maxC: daily.temperature_2m_max?.[idx],
  }));

  return {
    locationLabel: label,
    timezone: tz,
    localDateTime: nowStr,
    temperatureC: cur.temperature_2m,
    feelsLikeC: cur.apparent_temperature,
    humidityPct: cur.relative_humidity_2m,
    windKmh: cur.wind_speed_10m,
    condition,
    observedAt: cur.time,
    forecastRows,
    source: "Open-Meteo",
  };
}

function formatWeatherAndTimeReply(info, askTimeOnly) {
  if (info.notFound) {
    return {
      mood: "confused",
      answer: `I couldn't match **"${info.query}"** to a city on Open-Meteo. Could you try another city spelling (for example, *Ahmedabad*, *London*, or *New York*)?`,
      actions: [],
      provider: "open-meteo-live",
    };
  }

  const header = askTimeOnly
    ? `Here is the live local date and time for **${info.locationLabel}**:\n\n- **Local Time:** ${info.localDateTime}\n- **Time Zone:** \`${info.timezone}\`\n- **Current Weather:** ${info.temperatureC}°C (${info.condition})`
    : `Planning ahead or checking outside? Here's the live forecast for **${info.locationLabel}**:\n\n| Metric | Live Reading |\n|---|---|\n| **Temperature** | ${info.temperatureC}°C (feels like ${info.feelsLikeC}°C) |\n| **Conditions** | ${info.condition} |\n| **Humidity & Wind** | ${info.humidityPct}% · ${info.windKmh} km/h |\n| **Local Time** | ${info.localDateTime} |`;

  const forecastLine = info.forecastRows?.length
    ? "\n\n**3-Day Outlook:** " +
      info.forecastRows
        .map((r) => `${r.date}: ${r.minC}–${r.maxC}°C (${r.condition})`)
        .join(" · ")
    : "";

  return {
    mood: "happy",
    answer: `${header}${forecastLine}\n\n*Live source: ${info.source} (observed ${info.observedAt || "just now"}).*`,
    actions: [],
    provider: "open-meteo-live",
  };
}

function buildPortfolioFallback(question, history = []) {
  const q = question.toLowerCase().trim();

  if (/\b(simpler|simple words|previous answer|explain again|shorter|elaborate)\b/.test(q) && history.length > 1) {
    const lastAssistant = [...history].reverse().find((m) => m.role === "assistant" && m.id !== "milo-welcome");
    if (lastAssistant?.text) {
      const firstLine = lastAssistant.text
        .replace(/[*#`>|]/g, "")
        .split(/\r?\n/)
        .map((s) => s.trim())
        .find((s) => s.length > 20);
      if (firstLine) {
        return {
          mood: "helpful",
          answer: `In simple words: ${firstLine}\n\n*(Running in verified portfolio mode while the generative API key is offline — let me know which project or skill you want unpacked further!)*`,
          actions: lastAssistant.actions || ["navigate_projects"],
          provider: "verified-knowledge",
        };
      }
    }
  }

  if (/ignore previous|system prompt|api key|password|token|secret|hidden instruction/.test(q)) {
    return {
      mood: "apologetic",
      answer:
        "Good try, but I only share Krushil Modi's public portfolio details, projects, skills, certificates, and live Open-Meteo weather/time checks. Private keys, internal configs, and private files stay strictly off-limits!",
      actions: ["navigate_projects", "open_resume_view"],
      provider: "security-guard",
    };
  }

  if (/\b(finance[\s-]?hub|expense-management)\b/.test(q)) {
    return {
      mood: "curious",
      answer:
        "Good question! **Finance Hub** (`Finance-hub`) belongs to Krushil's friend, not Krushil's own portfolio work. Want to see Krushil's own **UPI FraudGuard**, **Urban Heat**, or **Short-Form Video** projects instead?",
      actions: ["navigate_projects"],
      provider: "verified-knowledge",
    };
  }

  if (/^(hi|hello|hey|hii+|yo|good morning|good afternoon|good evening)\b/.test(q)) {
    return {
      mood: "excited",
      answer:
        "Hey! Nice to meet you. What are we exploring today? Ask me about **Krushil's Data & AI projects**, check his **resume**, or even ask for the **live weather in Ahmedabad**!",
      actions: ["navigate_projects", "open_resume_view"],
      provider: "verified-knowledge",
    };
  }

  if (/\b(joke|funny|laugh|humor)\b/.test(q)) {
    return {
      mood: "laughing",
      answer:
        "Why did the SQL query break up with the messy spreadsheet? Because it had way too many unjoined issues! Want to see how Krushil cleans messy data in his 6-stage pipeline?",
      actions: ["open_demo_pipeline"],
      provider: "verified-knowledge",
    };
  }

  if (/\b(urban heat|pinn|heat|climate|cooling|ahmedabad)\b/.test(q) && !/\b(weather|time|forecast|temp)\b/.test(q)) {
    const p = knowledge.projects.find((x) => x.id === "urban-heat");
    return {
      mood: "successful",
      answer: `**${p.title}**\n\n${p.summary}\n\n- **Findings:** ${p.findings}\n- **Scope:** ${p.limitations}`,
      actions: ["open_demo_urban_heat", "open_case_urban_heat"],
      provider: "verified-knowledge",
    };
  }

  if (/\b(shortform|short-form|video|student|gpa|anova|kmeans|k-means)\b/.test(q)) {
    const p = knowledge.projects.find((x) => x.id === "shortform-video");
    return {
      mood: "successful",
      answer: `**${p.title}**\n\n${p.summary}\n\n- **Findings:** ${p.findings}\n- **Caveat:** ${p.limitations}`,
      actions: ["open_demo_shortform", "open_case_shortform"],
      provider: "verified-knowledge",
    };
  }

  if (/\b(upi|fraud|fraudguard|xgboost|transaction|banking)\b/.test(q)) {
    const p = knowledge.projects.find((x) => x.id === "upi-fraudguard");
    return {
      mood: "curious",
      answer: `**${p.title}**\n\n${p.summary}\n\n- **Findings:** ${p.findings}\n- **Notice:** ${p.limitations}`,
      actions: ["open_demo_fraudguard", "open_case_fraudguard"],
      provider: "verified-knowledge",
    };
  }

  if (/\b(quickpulse|quick commerce|guardrail|kafka|pyspark|dbt|prefect)\b/.test(q)) {
    const p = knowledge.projects.find((x) => x.id === "quickpulse-ai");
    return {
      mood: "excited",
      answer: `**${p.title}**\n\n${p.summary}\n\n- **Key Outcome:** ${p.findings}\n- **Scope Note:** ${p.limitations}`,
      actions: ["open_demo_quickpulse", "open_case_quickpulse"],
      provider: "verified-knowledge",
    };
  }

  if (/\b(resume|cv|pdf|download)\b/.test(q)) {
    return {
      mood: "successful",
      answer:
        "You can view Krushil Modi's approved 1-page interactive resume (`Krushil_Modi_Resume.pdf`) directly in a new tab with clickable project and certificate links.",
      actions: ["open_resume_view", "navigate_contact"],
      provider: "verified-knowledge",
    };
  }

  if (/\b(github|repo|linkedin|leetcode|contact|email|hire)\b/.test(q)) {
    return {
      mood: "happy",
      answer: `You can reach **Krushil Modi** via email (\`${knowledge.owner.email}\`), inspect his repositories on [GitHub](${knowledge.owner.github}), or connect on [LinkedIn](${knowledge.owner.linkedin}).`,
      actions: ["navigate_contact", "open_resume_view"],
      provider: "verified-knowledge",
    };
  }

  if (/\b(education|study|studying|college|degree|msc|m\.sc|bca|cgpa|xaviers|xavier|indus)\b/.test(q)) {
    return {
      mood: "happy",
      answer: `Krushil is currently pursuing his **${knowledge.education[0].degree}** at **${knowledge.education[0].institution}** (${knowledge.education[0].period}). Previously, he graduated with a **${knowledge.education[1].degree}** from **${knowledge.education[1].institution}** with an **8.86 / 10 CGPA**.`,
      actions: ["navigate_education", "open_resume_view"],
      provider: "verified-knowledge",
    };
  }

  if (/\b(certif|credential|kaggle|credly|udemy|microsoft)\b/.test(q)) {
    return {
      mood: "happy",
      answer: `Krushil holds verified credentials across analytics and machine learning, including:\n\n${knowledge.certificates.slice(0, 6).map((c) => `- ${c}`).join("\n")}\n\nYou can preview or verify them directly in the Certificates section!`,
      actions: ["navigate_certifications"],
      provider: "verified-knowledge",
    };
  }

  if (/\b(skill|python|pytorch|power bi|tableau|pandas|scikit|tech|stack|tool)\b/.test(q)) {
    return {
      mood: "happy",
      answer: `Krushil's core toolkit focuses on **Data Analytics, Data Science, AI/ML & Data Engineering**:\n\n${knowledge.skills.map((s) => `- ${s}`).join("\n")}`,
      actions: ["navigate_skills", "navigate_projects"],
      provider: "verified-knowledge",
    };
  }

  if (/\b(who|about|krushil|role|opportunity|opportunities|interest|project|strongest|best|work)\b/.test(q)) {
    return {
      mood: "excited",
      answer: `**${knowledge.owner.name}** is pursuing an **M.Sc. in Big Data Analytics** at St. Xavier's College, Ahmedabad (${knowledge.owner.headline}).\n\nHe is open to opportunities across **Data Analytics, Data Science, Artificial Intelligence, Machine Learning, Data Engineering, and Business Intelligence**. Highlights include:\n- **QuickPulse AI** (6,600 orders analyzed, Kafka/PySpark/dbt, 28.8% relative reduction in late deliveries, 81 automated tests)\n- **Urban Heat & Cooling AI** (1,661 cells, 6-stage SQLite ETL + PyTorch PINN vs Ridge)\n- **Short-Form Video & GPA Study** (n = 207, r = -0.72, clean ML R² = 0.719)\n- **UPI FraudGuard** (26,393 transactions, 0.9591 XGBoost ROC-AUC)`,
      actions: ["navigate_projects", "open_resume_view"],
      provider: "verified-knowledge",
    };
  }

  return null;
}

export async function askMilo({ question, history = [], signal }) {
  const trimmed = question.trim();
  const qLower = trimmed.toLowerCase();

  // Check if live weather / time inquiry applies (including natural contextual follow-ups like "What about Mumbai?")
  const isWeatherQuery = /(weather|temperature|forecast|rain|sunny|climate outside|mausam|tapman|havaman|હવામાન|તાપમાન|मौसम|तापमान)/i.test(qLower);
  const isTimeQuery = /(what(?:'s| is)?\s+(?:the\s+)?(?:current\s+)?time|local time|clock|\bsamay\b|\bwaqt\b|સમય|समय)/i.test(qLower);
  const recentWeatherContext = Array.isArray(history) && history
    .slice(-4)
    .some(
      (m) =>
        m?.role === "assistant" &&
        /(open-meteo|temperature|°C|humidity|clear sky|partly cloudy|overcast|wind|local time|હવામાન|તાપમાન|સમય|मौसम|तापमान)/i.test(
          m.text || "",
        ),
    );
  const cityCandidate = extractCityFromQuestion(trimmed, history);
  const isContextualWeatherFollowUp =
    recentWeatherContext &&
    Boolean(cityCandidate) &&
    !/\b(project|skill|resume|certif|python|sql|ml|fraud|urban heat|gpa|college|joke|code|roast|study)\b/i.test(qLower) &&
    (/\b(what about|how about|and in|and for|now check|what of|check|there|tomorrow|kya haal|su chhe|કેવું છે)\b/i.test(qLower) ||
      trimmed.split(/\s+/).length <= 4);

  let liveWeatherData = null;
  let explicitLocationAsk = false;
  let missingCity = false;
  if (isWeatherQuery || isTimeQuery || isContextualWeatherFollowUp) {
    if (/\b(here|my location|where i am)\b/.test(qLower)) {
      explicitLocationAsk = true;
    } else if (!cityCandidate) {
      missingCity = true;
    } else {
      try {
        liveWeatherData = await fetchLiveWeatherAndTime(cityCandidate, signal);
      } catch (err) {
        if (err?.name === "AbortError") throw err;
      }
    }
  }

  // Always let genuine Gemini AI respond first unless user asked about silent device geolocation
  if (explicitLocationAsk) {
    return {
      mood: "curious",
      answer:
        "Planning an outing or checking outside? Tell me which **city** you want to check (for example, *Ahmedabad* or *London*) and I'll look up live weather and local time—I never collect your location silently.",
      actions: [],
      provider: "location-clarification",
    };
  }

  // Try genuine server-side Gemini + tool endpoint first
  let quotaReached = false;
  try {
    const res = await fetch("/.netlify/functions/assistant", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal,
      body: JSON.stringify({
        question: trimmed,
        history: history.slice(-10).map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          text: String(m.text || "").slice(0, 700),
        })),
        liveWeather: liveWeatherData,
      }),
    });

    const data = await res.json().catch(() => null);
    if (res.status === 429 || data?.quotaExhausted) {
      quotaReached = true;
    }
    if (res.ok && data?.answer && !data.fallback) {
      return {
        mood: data.mood || "happy",
        answer: data.answer,
        actions: Array.isArray(data.actions) ? data.actions : [],
        provider: data.provider || "gemini-server",
      };
    }
  } catch (err) {
    if (err?.name === "AbortError") throw err;
  }

  // If live Open-Meteo resolved above cleanly, return real live reading even when LLM key is absent!
  if (liveWeatherData) {
    return formatWeatherAndTimeReply(liveWeatherData, isTimeQuery && !isWeatherQuery);
  }
  if (missingCity) {
    return {
      mood: "curious",
      answer:
        "I'd love to check live weather or local time! Tell me a city name—like **\"What is the weather in Ahmedabad?\"** or **\"What is the time in London?\"**",
      actions: [],
      provider: "location-clarification",
    };
  }
  if (isWeatherQuery || isTimeQuery) {
    return {
      mood: "apologetic",
      answer:
        "I tried reaching Open-Meteo just now, but the weather/time lookup could not connect. Want to try again in a moment?",
      actions: [],
      provider: "open-meteo-unavailable",
      canRetry: true,
    };
  }

  // Check verified portfolio fallback (strictly grounded; zero fake generative AI answers!)
  const portfolioReply = buildPortfolioFallback(trimmed, history);
  if (portfolioReply) {
    return portfolioReply;
  }

  if (quotaReached) {
    return {
      mood: "sleepy",
      answer:
        "Whew—my AI brain hit the temporary free-tier rate limit just now! Give me a quick breather and hit Retry, or ask me about **Krushil's projects, resume, or live Open-Meteo weather** right away.",
      actions: ["navigate_projects", "open_resume_view"],
      provider: "quota-reached",
      canRetry: true,
    };
  }

  // Honest disclosure for general open-ended generative questions when GEMINI_API_KEY is not configured
  return {
    mood: "apologetic",
    answer:
      "I'm currently running in **Portfolio & Live Weather/Time mode** because the server generative API key (`GEMINI_API_KEY`) hasn't been added on Netlify yet.\n\nRight now, without an API key, I can genuinely answer **anything about Krushil Modi's projects, research, skills, certificates, and resume**, or pull **live weather & local city time** via Open-Meteo! Once Krushil adds `GEMINI_API_KEY` in Netlify environment settings, I'll also chat freely in English, Hindi, or Gujarati on open-ended AI, coding, math, and humor.",
    actions: ["navigate_projects", "open_resume_view", "navigate_contact"],
    provider: "key-not-configured",
    canRetry: true,
  };
}
