/* ==========================================================================
   VERIFIED GITHUB PORTFOLIO DATASET — Abo5 (Abdullah Saleh)
   100% factual metadata inspected from github.com/Abo5 on 2026-12-25.
   Zero fabricated metrics, testimonials, or unverified claims.
   ========================================================================== */

export const PROFILE = {
  username: "Abo5",
  email: "alwadayi.abdullah@gmail.com",
  github: "https://github.com/Abo5",
  linkedin: "https://www.linkedin.com/in/abdullah-saleh-424bb9307/",
  x: "https://x.com/xxAbo7d_s",
  dribbble: "https://dribbble.com/A88",
  totals: {
    allRepos: 134,
    publicRepos: 55,
    curatedRepos: 45,
    packages: 7
  },
  // Verified primary language distribution across public non-fork repositories
  languageSpectrum: [
    { name: "TypeScript", count: 16, pct: 29, color: "#5C8FD6" },
    { name: "Ruby", count: 16, pct: 29, color: "#CC5454" },
    { name: "Go", count: 5, pct: 11, color: "#4BA3B5" },
    { name: "Python", count: 5, pct: 10, color: "#D4A359" },
    { name: "C# / .NET", count: 3, pct: 7, color: "#68A87B" },
    { name: "Rust & Swift", count: 3, pct: 7, color: "#C97A4B" },
    { name: "JS / HTML / CSS", count: 7, pct: 7, color: "#8F8A80" }
  ]
};

export const LANG_COLORS = {
  TypeScript: "#5C8FD6",
  JavaScript: "#D4B559",
  Ruby: "#CC5454",
  Go: "#4BA3B5",
  Rust: "#C97A4B",
  Python: "#6C9BD2",
  "C#": "#68A87B",
  Swift: "#D97548",
  HTML: "#B5785B",
  CSS: "#7C8FA6",
  C: "#8F8A80"
};

export const FLAGSHIPS = [
  {
    id: "traceo",
    number: "01",
    name: "Traceo (TADQEEQ)",
    repo: "traceo",
    url: "https://github.com/Abo5/traceo",
    year: "2026",
    domain: "ai",
    visualType: "photo",
    imageBase: "assets/showcase-intelligence",
    imageAltAr: "تكوين بصري معماري لمنشورات زجاجية داكنة وشعاع ضوئي دافئ يرمز إلى التحقق الحتمي وتتبع المتطلبات في منصة Traceo",
    imageAltEn: "Architectural dark-studio composition of smoked glass prisms and a calibrated amber light ray symbolizing deterministic verification in Traceo",
    stack: ["Next.js", "FastAPI", "Python", "Go", "PostgreSQL", "Airgapped Docker"],
    ar: {
      category: "ذكاء اصطناعي وهندسة جودة",
      tagline: "منصة ذكاء اصطناعي لتصميم اختبارات الـ API ومصفوفة التتبع الحتمية (TADQEEQ) — تحوّل وثائق المتطلبات إلى حزم اختبارات قابلة للتنفيذ والتدقيق.",
      archSummary: "Next.js + FastAPI + 6 محركات متخصصة + بوابة تحقق حتمية BO-07",
      proofSummary: "صفر معرّفات مختلقة + تصدير أدلة تدقيق تعاقدية + نشر معزول Airgapped",
      highlights: [
        "مبدأ هندسي صارم: «النموذج يقترح، والنظام يتحقق» عبر بوابة Grounding Gate (BO-07) تمنع أي معرّف غير موثّق.",
        "اكتشاف تلقائي لجرد نقاط النهاية من OpenAPI وPostman وHAR وInsomnia.",
        "ستة محركات معزولة: الاستيعاب، الاكتشاف، التوليد والتحقق، التنفيذ، مصفوفة التتبع الحية، والتحليلات.",
        "موثّقة بمواصفات مؤسسية كاملة (BRD / SRS / TRD) وتدعم التشغيل المعزول عبر Dockerfile.airgapped."
      ]
    },
    en: {
      category: "AI Verification & QA Platform",
      tagline: "AI test design & traceability platform (TADQEEQ) that transforms requirements documents into executable, requirement-linked API test suites.",
      archSummary: "Next.js + FastAPI + 6 Specialized Engines + BO-07 Grounding Gate",
      proofSummary: "Zero fabricated IDs + Contractual audit evidence export + Airgapped Docker",
      highlights: [
        "Core invariant: 'The model proposes, the system verifies' via a hard BO-07 grounding gate guaranteeing zero hallucinated identifiers.",
        "Automated endpoint inventory discovery from OpenAPI specs, Postman collections, HAR captures, and Insomnia exports.",
        "Six modular engines: ingestion, discovery, generation + grounding gate, execution, live traceability matrix, and insight.",
        "Enterprise-grade BRD/SRS/TRD specs with self-hosted LLM abstraction (Claude / local) and airgapped Docker support."
      ]
    }
  },
  {
    id: "raspberry-pi-monitor",
    number: "02",
    name: "Raspberry Pi Monitor & Tool",
    repo: "raspberry-pi-monitor",
    url: "https://github.com/Abo5/raspberry-pi-monitor",
    year: "2026",
    domain: "systems",
    visualType: "photo",
    imageBase: "assets/showcase-systems",
    imageAltAr: "صورة استوديو معمارية لهيكل حاسوب مصغّر من الألمنيوم الأسود المؤكسد مع حافة نحاسية دافئة ترمز لمشروع التحكم الآمن بـ Raspberry Pi",
    imageAltEn: "Studio macro photograph of a matte-black CNC anodized aluminum edge-compute enclosure with a brushed brass chamfer representing Raspberry Pi Monitor",
    stack: ["Rust (axum/tokio)", "Go (WebSocket Relay)", "React Native (Expo)", "TypeScript", "Swift"],
    ar: {
      category: "أنظمة مدمجة وبنية تحتية آمنة",
      tagline: "نظام خاص ومشفّر بالكامل لمراقبة والتحكم بـ Raspberry Pi من الآيفون بأسلوب سطح المكتب البعيد (RDP) — دون أي حساب سحابي.",
      archSummary: "عميل iOS (Expo/TS) ↔ وسيط Go عديم المعرفة ↔ خدمة Rust على الجهاز",
      proofSummary: "تثبيت بأمر واحد عبر systemd + بث شاشة وإدخال فأرة ولوحة مفاتيح مشفّر",
      highlights: [
        "خدمة خلفية مكتوبة بـ Rust (axum + tokio) تقيس مؤشرات الأداء الحية وتوفر طرفية تفاعلية وإجراءات مصرّح بها.",
        "وسيط اتصال متعدد المستأجرين مكتوب بـ Go (gorilla/websocket) بتشفير طرف-إلى-طرف عديم المعرفة (Zero-Knowledge).",
        "أداة التثبيت المرافقة (raspberry-pi-tool) تُنشئ مفتاح اتصال واحد وتدير الخدمة تلقائياً عبر systemd.",
        "تطبيق iPhone متكامل يعرض المقاييس الحية والتنبيهات وبث سطح المكتب والتحكم بالماوس ولوحة المفاتيح."
      ]
    },
    en: {
      category: "Embedded Systems & E2E Infrastructure",
      tagline: "Private, zero-knowledge remote telemetry, interactive shell, and RDP-style desktop control of a Raspberry Pi directly from an iPhone.",
      archSummary: "iOS Client (Expo/TS) ↔ Zero-Knowledge Go Relay ↔ Rust Pi Daemon",
      proofSummary: "One-command systemd setup + E2E encrypted remote desktop & input injection",
      highlights: [
        "High-efficiency Rust daemon (axum, tokio) streaming live hardware telemetry, shell sessions, allow-listed actions, and screen frames.",
        "Multi-tenant zero-knowledge connection broker in Go (gorilla/websocket)—only your iPhone and Pi ever hold the keys.",
        "Companion raspberry-pi-tool installer provisions a systemd service that auto-restarts on boot with a single pairing key.",
        "React Native (Expo SDK 57) + TypeScript + Swift iOS client engineered for low-latency mobile control."
      ]
    }
  },
  {
    id: "anaa-app",
    number: "03",
    name: "آناء · Anaa",
    repo: "Anaa-app",
    url: "https://github.com/Abo5/Anaa-app",
    year: "2026",
    domain: "mobile",
    visualType: "anaa",
    stack: ["TypeScript", "React Native", "Swift (WidgetKit)", "App Groups", "WCAG Audit"],
    ar: {
      category: "تطبيق iOS عربي · تصميم أحادي اللون",
      tagline: "رفيق أذكار ومواقيت صلاة لنظام iOS بالعربية أولاً، يعمل بلا إنترنت بالكامل وبأسلوب بصري أحادي اللون صارم: بلا حساب، بلا تتبع، بلا تشتيت.",
      archSummary: "React Native + امتداد AnaaWidgets بلغة Swift + لقطات App Group",
      proofSummary: "129 اختباراً ناجحاً + تدقيق WCAG + اختبار عقدي مشترك بين JS وSwift",
      highlights: [
        "فلسفة تصميم حازمة: «بلا حساب. بلا شبكة في المسار الحرج. بلا تحليلات. بلا ألوان مشتتة».",
        "129 اختباراً آلياً تمر بنجاح ضمن `npm run verify` تشمل تدقيق إمكانية الوصول وبوابة جودة المحتوى العربي.",
        "اختبار عقدي عابر للغات يتحقق من فك تشفير لقطات البيانات المبنية بـ JavaScript بواسطة هياكل Swift الأصلية في الويدجت.",
        "بناء نظيف بدون أخطاء عبر xcodebuild لتطبيق iOS وامتداد AnaaWidgets."
      ]
    },
    en: {
      category: "Arabic-First Offline iOS Companion",
      tagline: "An Arabic-first, completely offline, strictly monochrome adhkar and prayer companion for iOS. No account, no network on the critical path, no analytics.",
      archSummary: "React Native + Native Swift AnaaWidgets + Shared App Group Snapshots",
      proofSummary: "129 passing tests + WCAG audit + Cross-language JS↔Swift contract test",
      highlights: [
        "Deliberate minimalist ethos: no accounts, no telemetry, strictly monochrome typography centered on calm usability.",
        "129 automated tests under `npm run verify`, including a WCAG accessibility audit and an Arabic content verification gate.",
        "Cross-language contract test decoding JavaScript-built snapshots directly with native Swift WidgetKit structs.",
        "Compiles cleanly via xcodebuild across both main iOS target and AnaaWidgets extension."
      ]
    }
  },
  {
    id: "odysseus-go",
    number: "04",
    name: "Odysseus Go",
    repo: "odysseus-go",
    url: "https://github.com/Abo5/odysseus-go",
    year: "2026",
    domain: "ai",
    visualType: "architecture",
    archNodes: [
      { title: "Go 1.26 · Fiber v2 API", subAr: "توجيه فائق السرعة + مصادقة JWT وTOTP", subEn: "High-throughput router + JWT & TOTP 2FA", highlight: true },
      { title: "Agent · MCP · Research · Memory", subAr: "وكيل مستقل + بروتوكول MCP + ذاكرة سياقية", subEn: "Autonomous agent + MCP tools + contextual memory", highlight: false },
      { title: "Ollama LLM + ChromaDB + SQLite", subAr: "استدلال محلي + بحث دلالي متجهي + تخزين مدمج", subEn: "Local LLM inference + vector search + embedded DB", highlight: false },
      { title: "Calendar · Email · Tasks · Notes · Scheduler", subAr: "مساحة عمل شخصية متكاملة قابلة للاستضافة الذاتية", subEn: "Self-hosted unified personal productivity workspace", highlight: false }
    ],
    stack: ["Go 1.26", "Fiber v2", "Ollama", "ChromaDB", "MCP", "SQLite", "JWT / TOTP"],
    ar: {
      category: "منصة وكلاء ذكاء اصطناعي ذاتية الاستضافة",
      tagline: "بيئة عمل ووكيل ذكاء اصطناعي متكامل مكتوبة بلغة Go (Fiber v2) تجمع المحادثة، البحث، الذاكرة المتجهية، MCP، التقويم، البريد، والمهام في خادم ذاتي الاستضافة.",
      archSummary: "Go 1.26 + Fiber v2 + Ollama + ChromaDB + MCP + SQLite",
      proofSummary: "21 وحدة داخلية معزولة مع مصادقة TOTP ثنائية ونشر Docker Compose",
      highlights: [
        "بنية نظيفة مقسمة إلى 21 وحدة داخلية: agent وmcp وmemory وollama وchroma وresearch وscheduler وtotp.",
        "دعم كامل للنماذج المحلية عبر Ollama وتخزين المتجهات عبر ChromaDB وقاعدة بيانات SQLite بدون اعتماد CGo.",
        "طبقة أمان متكاملة تشمل JWT v5 وتشفير x/crypto والتحقق الثنائي TOTP.",
        "جاهزة للتشغيل الفوري بحاويات Docker مع واجهة ويب مدمجة."
      ]
    },
    en: {
      category: "Self-Hosted Autonomous AI Workspace",
      tagline: "A complete self-hosted personal AI agent and workspace server written in Go (Fiber v2), unifying chat, MCP tooling, vector memory, calendar, email, notes, and scheduled tasks.",
      archSummary: "Go 1.26 + Fiber v2 + Ollama + ChromaDB + MCP + Embedded SQLite",
      proofSummary: "21 clean internal domain modules with TOTP 2FA and Docker Compose",
      highlights: [
        "Modular Go architecture spanning 21 internal packages: agent, mcp, memory, ollama, chroma, research, scheduler, calendar, and totp.",
        "Local-first AI inference with Ollama, semantic memory with ChromaDB, and pure-Go SQLite (`modernc.org/sqlite`).",
        "Production authentication layer with JWT v5, bcrypt/crypto hardening, and built-in TOTP two-factor auth.",
        "Containerized with Dockerfile & Docker Compose plus integrated web UI."
      ]
    }
  }
];

export const DUO_FLAGSHIPS = [
  {
    id: "mobrecon-go",
    number: "05",
    name: "mobrecon-go",
    repo: "mobrecon-go",
    url: "https://github.com/Abo5/mobrecon-go",
    year: "2026",
    domain: "security",
    stack: ["Go (Zero External Deps)", "APK / IPA Analysis", "AXML Parser", "Frida", "Objection"],
    cli: [
      { type: "cmd", text: "$ go run . app.apk --full" },
      { type: "dim", text: "# Static AXML/APK/IPA parsing + dynamic Frida & Objection" },
      { type: "cmd", text: "$ go run . --doctor" },
      { type: "dim", text: "# Verifies toolchain & prints live readiness matrix" }
    ],
    ar: {
      category: "أمن تطبيقات الجوال · Go",
      title: "mobrecon-go — أداة تحليل أمني لتطبيقات Android وiOS",
      summary: "إعادة بناء كاملة لأداة الفحص الأمني لتطبيقات الجوال بلغة Go الصافية (المكتبة القياسية فقط — صفر اعتماديات خارجية). تحلّل ملفات APK وIPA وتفك شفرة AXML وتُؤتمت الفحص الديناميكي عبر Frida وObjection من واجهة طرفية تفاعلية."
    },
    en: {
      category: "Mobile Security Analysis · Pure Go",
      title: "mobrecon-go — Zero-Dependency Mobile Security Toolkit",
      summary: "Clean Go reimplementation of a mobile app security reconnaissance toolkit written with zero external dependencies (Go standard library only). Parses APK, IPA, and binary AXML, and orchestrates Frida/Objection dynamic analysis."
    }
  },
  {
    id: "mersad-medi",
    number: "06",
    name: "Mersad News & Medi",
    repo: "mersad-news",
    url: "https://github.com/Abo5/mersad-news",
    year: "2026",
    domain: "ai",
    stack: ["Go (chi + pgxpool)", "PostgreSQL", "NVIDIA AI", "Python Multi-Agent", "Playwright"],
    cli: [
      { type: "cmd", text: "mersad-news/backend → Go MVC + Goroutine RSS/AI Workers" },
      { type: "dim", text: "PostgreSQL (pgxpool) + NVIDIA AI synthesis pipeline" },
      { type: "cmd", text: "medi/orchestrator.py → Classifier → Judge → Aggregator" },
      { type: "dim", text: "Multi-agent moderation for Saudi X/Twitter streams" }
    ],
    ar: {
      category: "استخبارات البيانات والوكلاء المتعددين",
      title: "مرصاد الأخبار (Mersad) ونظام Medi متعدد الوكلاء",
      summary: "منظومتان متكاملتان في الرصد الذكي: «مرصاد» بخادم Go متزامن وPostgreSQL وتوليف NVIDIA AI للأخبار العالمية، و«Medi» بهندسة وكلاء متعددين (مصنّف + محكّم + مجمّع) لمراقبة وتصنيف المحتوى السعودي على منصة X."
    },
    en: {
      category: "Real-Time Intelligence & Multi-Agent AI",
      title: "Mersad News & Medi Multi-Agent Moderation",
      summary: "Two complementary intelligence architectures: Mersad pairs a concurrent Go MVC backend, pgxpool/PostgreSQL, and NVIDIA AI synthesis; Medi runs a Python multi-agent pipeline (Classification → Judge → Aggregator) moderating Saudi X streams."
    }
  }
];

export const PACKAGES = [
  {
    name: "arabic-wordify-go",
    lang: "Go",
    year: "2026",
    url: "https://github.com/Abo5/arabic-wordify-go",
    install: "go get github.com/Abo5/arabic-wordify-go",
    ar: "تحويل الأرقام إلى كلمات عربية وتفقيط المبالغ (SAR/USD/AED/KWD) والأعداد الترتيبية والتحويل العكسي — بدون اعتماديات خارجية.",
    en: "Zero-dependency Go library converting numbers up to 10^27 into Arabic words, financial Tafqeet (SAR/USD/AED/KWD), ordinals, and reverse parsing."
  },
  {
    name: "arabic-wordify",
    lang: "Ruby",
    year: "2024",
    url: "https://github.com/Abo5/arabic-wordify",
    install: "gem install arabic-wordify",
    ar: "حزمة RubyGem لتحويل الأرقام العربية والإنجليزية حتى سبتيليون (10^24) إلى مكافئها اللفظي بالعربية مع تغطية اختبارات.",
    en: "Published RubyGem converting Arabic and English integers up to a septillion (10^24) into Arabic words with automated test coverage."
  },
  {
    name: "shodany",
    lang: "Ruby",
    year: "2024",
    url: "https://github.com/Abo5/shodany",
    install: "gem install shodany",
    ar: "مكتبة Ruby موثّقة بـ Yard Docs وCI للتكامل البرمجي مع واجهة Shodan API لأبحاث الأمن والبنية التحتية (★2).",
    en: "Published RubyGem client for the Shodan API complete with Yard documentation, RSpec suite, and GitHub Actions CI (2 stars)."
  },
  {
    name: "readlines",
    lang: "Ruby",
    year: "2025",
    url: "https://github.com/Abo5/readlines",
    install: "gem install readlines",
    ar: "مكتبة Ruby لمعالجة الملفات النصية وCSV وJSON: بحث بأنماط متعددة، تقسيم، دمج، تحويل ترميز وتصفية متقدمة.",
    en: "Versatile RubyGem for text/CSV/JSON processing: multi-pattern search, splitting, merging, encoding conversion, and column operations."
  },
  {
    name: "RubiSpeech",
    lang: "Ruby",
    year: "2025",
    url: "https://github.com/Abo5/RubiSpeech",
    install: "gem install RubiSpeech",
    ar: "حزمة Ruby خفيفة لتحويل النص إلى كلام (TTS) تتكيّف تلقائياً مع Windows وmacOS وLinux لتطبيقات الذكاء الاصطناعي.",
    en: "Lightweight cross-platform Ruby TTS gem with automatic OS detection (Windows, macOS, Linux) tailored for AI and NLP workflows."
  },
  {
    name: "ghost_youtube",
    lang: "Ruby",
    year: "2025",
    url: "https://github.com/Abo5/ghost_youtube",
    install: "gem install ghost_youtube",
    ar: "مكتبة Ruby لاستخراج وتحميل الوسائط والترجمات النصية وإدارة الكوكيز من YouTube وVimeo عبر yt-dlp.",
    en: "Lightweight RubyGem for extracting videos, audio tracks, and captions from YouTube and Vimeo with cookie handling."
  },
  {
    name: "rcrypto",
    lang: "Ruby",
    year: "2024",
    url: "https://github.com/Abo5/rcrypto",
    install: "gem install rcrypto",
    ar: "مكتبة تشفير تعليمية وتطبيقية بلغة Ruby توفر خوارزميات XOR وCaesar وSubstitution بواجهة برمجية مبسطة.",
    en: "Custom Ruby encryption gem implementing XOR, Caesar, and substitution ciphers with RSpec tests."
  }
];

/* Curated public repositories verified from github.com/Abo5 */
export const REPOSITORIES = [
  {
    name: "Jobs-bot",
    url: "https://github.com/Abo5/Jobs-bot",
    lang: "JavaScript",
    langs: ["JavaScript", "Shell"],
    domain: "ai",
    stars: 0,
    pushedAt: "2026-10-05",
    ar: "بوت ذكي يجمع الوظائف السعودية من عدة مصادر كل ساعتين بتوقيت الرياض، يثري الأوصاف ويحللها بالذكاء الاصطناعي، وينشر الأهم تلقائياً في تيليجرام مع تعويض المواعيد الفائتة.",
    en: "Automated Saudi tech-jobs bot scraping multiple sources every 2 hours (Riyadh time), enriching full job descriptions, filtering via AI, and publishing to Telegram with mandatory missed-slot catch-up.",
    highlightsAr: ["يعمل 12 نافذة يومياً بتوقيت الرياض مع نافذة متدحرجة لآخر 24 ساعة", "إثراء الوصف الكامل للوظيفة لاستبعاد الوظائف غير البرمجية بدقة", "أتمتة اكتشاف أنظمة ATS وتنظيف الحالة تلقائياً"],
    highlightsEn: ["12 scheduled Riyadh-time slots daily with rolling 24h freshness window", "Full job description enrichment preventing false-positive non-software titles", "Automated ATS discovery and resilient state management"]
  },
  {
    name: "raspberry-pi-monitor",
    url: "https://github.com/Abo5/raspberry-pi-monitor",
    lang: "TypeScript",
    langs: ["TypeScript", "Rust", "Swift", "Go"],
    domain: "systems",
    stars: 0,
    pushedAt: "2026-10-02",
    ar: "مراقبة وتحكم بعيد مشفّر طرف-إلى-طرف بأجهزة Raspberry Pi من الآيفون مع بث سطح المكتب وطرفية تفاعلية.",
    en: "Private zero-knowledge remote telemetry, interactive shell, and RDP-style desktop control of Raspberry Pi from iPhone.",
    highlightsAr: ["عميل React Native/Expo + Swift للآيفون", "خادم daemon بلغة Rust (axum/tokio)", "وسيط Zero-Knowledge WebSocket بلغة Go"],
    highlightsEn: ["React Native Expo SDK 57 + Swift iOS client", "Rust (axum/tokio) telemetry & remote desktop daemon", "Go zero-knowledge encrypted relay server"]
  },
  {
    name: "sun-mughataa-by-kammelna",
    url: "https://github.com/Abo5/sun-mughataa-by-kammelna",
    lang: "C#",
    langs: ["C#", "JavaScript", "Python"],
    domain: "security",
    stars: 1,
    pushedAt: "2026-09-28",
    ar: "أرشيف هندسة عكسية وتحليل معماري شامل لتطبيق كملنا (Unity / IL2CPP) مع توثيق مواصفات البلوت والطرنيب وأدوات Ghidra وCecil مخصصة.",
    en: "Comprehensive reverse engineering and architectural reconstruction archive of Kammelna iOS (Unity/IL2CPP) with Baloot/Tarneeb specs and custom Ghidra/Cecil tooling.",
    highlightsAr: ["استخراج منظم لـ 1018 ملفاً وأرشفة المواصفات الهندسية", "أدوات مخصصة بلغة Python وC# (cecilcount, ildecomp, Ghidra scripts)", "هيكلة معزولة بوضوح بين الأرشيف والكود المفكوك والأدوات"],
    highlightsEn: ["Structured archive of 1,018 extracted files and formal game specifications", "Custom Python & C# analysis tooling (Ghidra scripts, cecilcount, ildecomp)", "Clean separation across archive, decompiled C# source, and tooling"]
  },
  {
    name: "Anaa-app",
    url: "https://github.com/Abo5/Anaa-app",
    lang: "TypeScript",
    langs: ["TypeScript", "Swift", "JavaScript"],
    domain: "mobile",
    stars: 0,
    pushedAt: "2026-09-22",
    ar: "تطبيق أذكار ومواقيت صلاة عربي أولاً لنظام iOS، يعمل بلا إنترنت بالكامل وبتصميم أحادي اللون صارم مع ويدجت Swift و129 اختباراً.",
    en: "Arabic-first, offline-only, strictly monochrome adhkar and prayer companion for iOS with native Swift WidgetKit and 129 automated tests.",
    highlightsAr: ["129 اختباراً تشمل تدقيق WCAG وبوابة المحتوى العربي", "اختبار عقدي مشترك بين JavaScript وSwift WidgetKit", "بدون حسابات أو تتبع أو اتصال شبكي في المسار الحرج"],
    highlightsEn: ["129 passing tests including WCAG audit and Arabic content gate", "Cross-language JS-to-Swift snapshot contract test", "Zero accounts, zero analytics, offline critical path"]
  },
  {
    name: "traceo",
    url: "https://github.com/Abo5/traceo",
    lang: "Python",
    langs: ["Python", "Go", "TypeScript", "HTML"],
    domain: "ai",
    stars: 1,
    pushedAt: "2026-09-05",
    ar: "منصة ذكاء اصطناعي لتصميم اختبارات الـ API ومصفوفة التتبع (TADQEEQ) مع بوابة تحقق حتمية BO-07 تضمن عدم اختلاق أي معرّف.",
    en: "AI test design & traceability platform (TADQEEQ) turning requirements into grounded, executable API test suites with zero fabricated identifiers.",
    highlightsAr: ["6 محركات متخصصة + بوابة BO-07 للتحقق الحتمي", "اكتشاف النقاط من OpenAPI وPostman وHAR وInsomnia", "نشر معزول Airgapped Docker مع وثائق BRD/SRS/TRD"],
    highlightsEn: ["Six engines + BO-07 deterministic grounding gate", "Endpoint discovery from OpenAPI, Postman, HAR & Insomnia", "Airgapped Docker packaging with enterprise BRD/SRS/TRD"]
  },
  {
    name: "mobrecon-go",
    url: "https://github.com/Abo5/mobrecon-go",
    lang: "Go",
    langs: ["Go", "Shell"],
    domain: "security",
    stars: 0,
    pushedAt: "2026-08-22",
    ar: "أداة تحليل أمني لتطبيقات Android (APK) وiOS (IPA) بلغة Go الصافية بدون أي اعتماديات خارجية مع دعم Frida وObjection.",
    en: "Zero-dependency Go mobile app analysis toolkit supporting APK/IPA static parsing, binary AXML decoding, and Frida/Objection orchestration.",
    highlightsAr: ["المكتبة القياسية لـ Go فقط — صفر اعتماديات خارجية", "قائمة طرفية تفاعلية وأمر --doctor لفحص الجاهزية", "فحص ثابت وديناميكي بسطر واحد (--full)"],
    highlightsEn: ["Pure Go standard library with zero external dependencies", "Interactive CLI menu plus --doctor & --setup automation", "Single-command static + dynamic pipeline (--full)"]
  },
  {
    name: "Raspberry-pi-app",
    url: "https://github.com/Abo5/Raspberry-pi-app",
    lang: "TypeScript",
    langs: ["TypeScript", "Rust", "Shell"],
    domain: "systems",
    stars: 0,
    pushedAt: "2026-08-18",
    ar: "الإصدار التأسيسي لتطبيق مراقبة Raspberry Pi من الآيفون مع عميل Rust وخدمة الربط الآمن والويدجت.",
    en: "Foundational iPhone remote monitoring suite for Raspberry Pi combining a Rust agent daemon, rendezvous broker, and mobile widgets.",
    highlightsAr: ["مقاييس حيّة وتنبيهات وويدجت iOS", "اتصال مشفّر بمفاتيح محلية بدون سحابة", "بنية متعددة المجلدات: agent وclient وrendezvous"],
    highlightsEn: ["Live telemetry, alerts, and iOS widgets", "Local-key encrypted connectivity without cloud accounts", "Clean multi-service layout: agent, client, rendezvous"]
  },
  {
    name: "arabic-wordify-go",
    url: "https://github.com/Abo5/arabic-wordify-go",
    lang: "Go",
    langs: ["Go"],
    domain: "libraries",
    stars: 0,
    pushedAt: "2026-08-18",
    ar: "مكتبة Go خالية من الاعتماديات لتحويل الأرقام حتى 10^27 إلى كلمات عربية مع تفقيط العملات (SAR/USD/AED/EGP/KWD/QAR) والتحويل العكسي.",
    en: "Zero-dependency Go library converting integers up to 10^27 into Arabic words with currency Tafqeet, ordinals, decimals, gender inflection, and reverse parsing.",
    highlightsAr: ["دعم الأرقام العربية ٠-٩ والإنجليزية 0-9 والأعداد الترتيبية", "تفقيط مالي جاهز لست عملات عربية وعالمية", "معجم لغوي مرجعي LEXICON.md واختبارات وحدة شاملة"],
    highlightsEn: ["Supports Arabic & Latin numerals, ordinals, decimals, gender rules", "Built-in Tafqeet for SAR, USD, AED, EGP, KWD, QAR", "Complete LEXICON.md reference and Go unit test suite"]
  },
  {
    name: "Go-IDE",
    url: "https://github.com/Abo5/Go-IDE",
    lang: "TypeScript",
    langs: ["TypeScript", "Swift", "Go", "Kotlin"],
    domain: "mobile",
    stars: 0,
    pushedAt: "2026-08-18",
    ar: "بيئة تطوير محمولة للغة Go (Codex) للهواتف الذكية تجمع محرراً ذكياً بتلوين نحوي، إدارة مساحات عمل، وإكمال gopls.",
    en: "Codex mobile Go IDE combining syntax highlighting via RegexGoParser, workspace management, smart file actions, and cloud-backed gopls autocomplete.",
    highlightsAr: ["توثيق قرارات معمارية كامل (ADR) وخطة هندسية MASTER_PLAN", "دعم Android كهدف تسليم نشط مع هيكل iOS Swift جاهز", "محلل نحوي مخصص للغة Go وإجراءات ملفات ذكية"],
    highlightsEn: ["ADR-driven engineering architecture and full MASTER_PLAN", "Android-first delivery target with ready Swift/iOS bridges", "Custom RegexGoParser and workspace file automation"]
  },
  {
    name: "raspberry-pi-tool",
    url: "https://github.com/Abo5/raspberry-pi-tool",
    lang: "Rust",
    langs: ["Rust", "Shell", "Go"],
    domain: "systems",
    stars: 0,
    pushedAt: "2026-08-12",
    ar: "أداة التثبيت والخدمة الخلفية بلغة Rust لأجهزة Raspberry Pi — أمر واحد يبني الـ daemon ويولّد مفتاح الربط ويثبّت خدمة systemd دائمة.",
    en: "Rust Pi-side daemon and one-command systemd installer generating a single encrypted pairing key for the Raspberry App.",
    highlightsAr: ["مبنية بـ Rust Cargo لضمان استهلاك ذاكرة منخفض واستقرار طويل", "إعادة تشغيل تلقائية عند الإقلاع أو الأعطال عبر systemd", "ملف SECURITY.md ومثال إعدادات agent.example.toml"],
    highlightsEn: ["Compiled Rust daemon for ultra-low memory footprint on Pi", "Automatic restart on boot and crash recovery via systemd", "Includes SECURITY.md policy and clean TOML configuration"]
  },
  {
    name: "odysseus-go",
    url: "https://github.com/Abo5/odysseus-go",
    lang: "Go",
    langs: ["Go", "JavaScript", "CSS", "HTML"],
    domain: "ai",
    stars: 0,
    pushedAt: "2026-08-07",
    ar: "منصة وكيل ذكاء اصطناعي ومساحة عمل شخصية ذاتية الاستضافة بـ Go 1.26 وFiber v2 وOllama وChromaDB وبروتوكول MCP.",
    en: "Self-hosted Go 1.26 autonomous AI agent and personal workspace integrating Fiber v2, Ollama, ChromaDB, MCP, SQLite, JWT, and TOTP.",
    highlightsAr: ["21 حزمة داخلية: وكيل، MCP، ذاكرة، بحث، تقويم، بريد، مهام", "قاعدة بيانات SQLite نقية بـ Go مع بحث متجهي عبر ChromaDB", "أمان JWT v5 + TOTP ونشر جاهز بـ Docker Compose"],
    highlightsEn: ["21 domain packages: agent, MCP, memory, research, calendar, tasks", "Pure-Go SQLite combined with ChromaDB vector retrieval", "JWT v5 + TOTP authentication and Docker Compose ready"]
  },
  {
    name: "mersad-news",
    url: "https://github.com/Abo5/mersad-news",
    lang: "TypeScript",
    langs: ["TypeScript", "Go", "JavaScript", "CSS"],
    domain: "ai",
    stars: 0,
    pushedAt: "2026-08-07",
    ar: "مرصاد الأخبار — منصة استخبارات إخبارية فورية بخادم Go MVC وPostgreSQL وgoroutines للتجميع وتوليف الذكاء الاصطناعي عبر NVIDIA AI.",
    en: "Real-time global news intelligence platform powered by a Go MVC API (chi, pgxpool), PostgreSQL, concurrent RSS/AI workers, and NVIDIA AI synthesis.",
    highlightsAr: ["عمّال خلفيون بـ goroutines لجلب RSS وتلخيص الأخبار", "طبقة بيانات pgxpool مع هجرات SQL مدمجة", "واجهة Vite/TypeScript مع إعداد Nginx وDocker Compose"],
    highlightsEn: ["Background goroutine workers for RSS ingestion and AI briefs", "PostgreSQL pgxpool repository layer with embedded migrations", "TypeScript/Vite SPA paired with Nginx & Docker Compose"]
  },
  {
    name: "AI-Job-Acceleration-System-2",
    url: "https://github.com/Abo5/AI-Job-Acceleration-System-2",
    lang: "Python",
    langs: ["Python", "JavaScript", "CSS", "HTML"],
    domain: "ai",
    stars: 0,
    pushedAt: "2026-03-07",
    ar: "نظام SaaS بالذكاء الاصطناعي لتحليل ملاءمة السيرة الذاتية وإعادة صياغتها بتحقق حتمي يمنع الاختلاق مع دورة رصيد HOLD/COMMIT/ROLLBACK.",
    en: "Production AI SaaS analyzing PDF/DOCX CV-job fit, rewriting sections with deterministic anti-fabrication verification, and enforcing HOLD/COMMIT/ROLLBACK credit billing.",
    highlightsAr: ["تحليل PDF/DOCX وإعادة صياغة موثّقة ضد الاختلاق", "ضمان سلامة الرصيد بمعاملات ذرية وإعادة محاولة متماثلة (Idempotent)", "لوحة مؤشرات تشغيلية مع Circuit Breaker ومراقبة صحة الذكاء الاصطناعي"],
    highlightsEn: ["PDF/DOCX CV parsing with deterministic anti-fabrication rewrite checks", "Atomic HOLD/COMMIT/ROLLBACK credit integrity and idempotent retries", "Operational KPIs, circuit breaker, and technical audit documentation"]
  },
  {
    name: "medi",
    url: "https://github.com/Abo5/medi",
    lang: "Python",
    langs: ["Python", "Go"],
    domain: "ai",
    stars: 1,
    pushedAt: "2026-01-27",
    ar: "نظام إشراف وتصنيف محتوى متعدد الوكلاء (Multi-Agent) بـ Python وGo لمراقبة تغريدات منصة X المرتبطة بالسعودية بعدالة واتساق.",
    en: "Scalable Python & Go multi-agent content moderation pipeline classifying and reviewing Saudi-related X/Twitter posts via Classification, Judge, and Aggregator agents.",
    highlightsAr: ["ثلاثة وكلاء متخصصين: ClassificationAgent وJudgeAgent وAggregatorAgent", "فصل كامل لطبقة الجمع عبر Playwright (TwitterScraper)", "تواصل مهيكل بـ JSON مع منسّق مركزي Orchestrator"],
    highlightsEn: ["Three specialized agents: Classifier, Judge, and Aggregator", "Decoupled Playwright scraper and DataManager persistence", "Structured JSON agent protocol coordinated by Orchestrator"]
  },
  {
    name: "Git-lab",
    url: "https://github.com/Abo5/Git-lab",
    lang: "HTML",
    langs: ["Markdown"],
    domain: "libraries",
    stars: 0,
    pushedAt: "2026-03-12",
    ar: "دليل عملي ومباشر لإتقان Git وإدارة الفروع والتعافي من الأخطاء الإنتاجية مكتوب بأسلوب هندسي واقعي للمطورين.",
    en: "Pragmatic developer field guide to Git workflows, safe branching, and production recovery written from real engineering lessons.",
    highlightsAr: ["شرح عملي لإنقاذ المستودعات واستخدام reflog وrebase بأمان", "أسلوب تعليمي مباشر خالٍ من التعقيد النظري"],
    highlightsEn: ["Practical Git recovery patterns, reflog, and safe rebase workflows", "Direct, experience-driven guide written for working developers"]
  },
  {
    name: "dashboard-tatabooa",
    url: "https://github.com/Abo5/dashboard-tatabooa",
    lang: "HTML",
    langs: ["HTML"],
    domain: "web",
    stars: 0,
    pushedAt: "2025-12-12",
    ar: "واجهة لوحة تتبّع ومتابعة تشغيلية عربية خفيفة وسريعة الاستجابة.",
    en: "Lightweight Arabic operational tracking dashboard built in clean HTML/CSS/JS.",
    highlightsAr: ["تصميم عربي RTL مخصص لمتابعة المؤشرات التشغيلية", "ملف واحد خفيف سريع التحميل بدون تبعيات ثقيلة"],
    highlightsEn: ["Arabic RTL layout tailored for operational tracking", "Zero-dependency fast static architecture"]
  },
  {
    name: "wallpaper-website",
    url: "https://github.com/Abo5/wallpaper-website",
    lang: "TypeScript",
    langs: ["TypeScript", "CSS", "JavaScript"],
    domain: "web",
    stars: 0,
    pushedAt: "2025-07-21",
    ar: "منصة ويب لاستعراض وتحميل الخلفيات عالية الدقة مبنية بـ TypeScript وReact.",
    en: "High-resolution wallpaper gallery web application built with TypeScript and modern CSS.",
    highlightsAr: ["تصفح مرئي متجاوب وتنظيم فئات الخلفيات", "مكتوبة بالكامل بـ TypeScript"],
    highlightsEn: ["Responsive visual gallery with category browsing", "Built with strongly typed TypeScript components"]
  },
  {
    name: "streaming-website",
    url: "https://github.com/Abo5/streaming-website",
    lang: "TypeScript",
    langs: ["TypeScript", "CSS", "JavaScript"],
    domain: "web",
    stars: 0,
    pushedAt: "2025-07-15",
    ar: "واجهة منصة بث مرئي حديثة بـ TypeScript وNext.js مع تصفح فئات الأفلام والمسلسلات.",
    en: "Modern TypeScript streaming interface featuring media catalogs and responsive playback views.",
    highlightsAr: ["واجهة تصفح محتوى مرئي متجاوبة", "بنية مكونات قابلة لإعادة الاستخدام بـ TypeScript"],
    highlightsEn: ["Responsive catalog browsing interface", "Reusable TypeScript UI component architecture"]
  },
  {
    name: "Prayer-Times",
    url: "https://github.com/Abo5/Prayer-Times",
    lang: "C#",
    langs: ["C#", "CSS", "HTML", "JavaScript"],
    domain: "web",
    stars: 0,
    pushedAt: "2025-06-11",
    ar: "تطبيق ويب لعرض مواقيت الصلاة مبني بإطار العمل .NET C# وبنمط MVC.",
    en: "Prayer times web application engineered with C# .NET following the MVC architectural pattern.",
    highlightsAr: ["بنية ASP.NET MVC نظيفة بـ C#", "عرض واضح لمواقيت الصلاة مع تنسيق متجاوب"],
    highlightsEn: ["Structured ASP.NET MVC architecture in C#", "Clean prayer schedule presentation with responsive CSS"]
  },
  {
    name: "food-calorie-analyzer-ai",
    url: "https://github.com/Abo5/food-calorie-analyzer-ai",
    lang: "TypeScript",
    langs: ["TypeScript", "Ruby", "CSS", "JavaScript"],
    domain: "ai",
    stars: 0,
    pushedAt: "2025-06-11",
    ar: "تطبيق ذكاء اصطناعي لتحليل السعرات والقيم الغذائية للوجبات بواجهة TypeScript وخلفية Ruby.",
    en: "AI-powered meal calorie and nutrition analyzer combining a TypeScript frontend with a Ruby backend.",
    highlightsAr: ["تكامل TypeScript مع خلفية Ruby", "تحليل تقديري فوري للسعرات والعناصر الغذائية"],
    highlightsEn: ["Full-stack TypeScript frontend + Ruby backend", "Fast AI-assisted nutrition and calorie breakdown"]
  },
  {
    name: "summarize-youtube",
    url: "https://github.com/Abo5/summarize-youtube",
    lang: "JavaScript",
    langs: ["JavaScript", "Ruby", "Go", "HTML"],
    domain: "ai",
    stars: 0,
    pushedAt: "2025-06-11",
    ar: "أداة متعددة اللغات (JS/Ruby/Go) لتلخيص مقاطع يوتيوب الطويلة واستخلاص النقاط الرئيسية بالذكاء الاصطناعي.",
    en: "Polyglot (JavaScript, Ruby, Go) web application summarizing YouTube videos into structured key takeaways.",
    highlightsAr: ["معمارية فصل كاملة بين frontend وbackend", "استخراج نصوص الفيديو وتوليد ملخصات فورية"],
    highlightsEn: ["Clean frontend/backend split architecture", "Automated transcript extraction and concise AI summaries"]
  },
  {
    name: "enter-face-ui-ux",
    url: "https://github.com/Abo5/enter-face-ui-ux",
    lang: "TypeScript",
    langs: ["TypeScript", "CSS", "HTML"],
    domain: "web",
    stars: 0,
    pushedAt: "2025-06-11",
    ar: "مشروع استكشاف وتصميم واجهات مستخدم وتجربة استخدام حديثة بـ TypeScript وReact.",
    en: "UI/UX interface design exploration built with TypeScript, React, and modular component primitives.",
    highlightsAr: ["مكونات واجهة قابلة للتخصيص مع إعداد ESLint", "تركيز على الحركات الدقيقة والتدرج البصري"],
    highlightsEn: ["Composable component architecture with ESLint setup", "Focused on visual hierarchy and micro-interactions"]
  },
  {
    name: "streaming-platform",
    url: "https://github.com/Abo5/streaming-platform",
    lang: "TypeScript",
    langs: ["TypeScript", "CSS", "JavaScript"],
    domain: "web",
    stars: 0,
    pushedAt: "2025-05-11",
    ar: "منصة متكاملة للأفلام والمسلسلات مبنية بـ Next.js وTypeScript مع صفحات عرض وتصنيف ديناميكية.",
    en: "Unified movies and series streaming platform built with Next.js App Router and TypeScript.",
    highlightsAr: ["تطبيق Next.js كامل بمجلدات app وcomponents وhooks وlib", "تصميم داكن متجاوب لتصفح المحتوى المرئي"],
    highlightsEn: ["Full Next.js App Router architecture (app, components, hooks, lib)", "Responsive dark catalog browsing experience"]
  },
  {
    name: "to-do-list-Api",
    url: "https://github.com/Abo5/to-do-list-Api",
    lang: "C#",
    langs: ["C#"],
    domain: "web",
    stars: 0,
    pushedAt: "2025-04-14",
    ar: "واجهة برمجة تطبيقات RESTful لإدارة المهام مبنية بـ .NET C# مع ملفات اختبار HTTP جاهزة.",
    en: "Clean RESTful task management Web API engineered in C# .NET with ready HTTP test specifications.",
    highlightsAr: ["تطبيق عملي لأنماط .NET Minimal/Web API", "ملفات TodoApi.http لاختبار نقاط النهاية مباشرة"],
    highlightsEn: ["Idiomatic C# .NET Web API architecture", "Includes TodoApi.http direct endpoint test scripts"]
  },
  {
    name: "minhaj-platform",
    url: "https://github.com/Abo5/minhaj-platform",
    lang: "TypeScript",
    langs: ["TypeScript", "CSS", "JavaScript"],
    domain: "web",
    stars: 0,
    pushedAt: "2025-03-29",
    ar: "منصة «مِنهَج» لإدارة المشاريع والفرق والمهام بواجهة Next.js/TypeScript وتصميم قواعد بيانات علائقية متكاملة.",
    en: "Minhaj project & team management platform combining a Next.js/TypeScript UI with full relational database schema design.",
    highlightsAr: ["نمذجة كاملة للمستخدمين والفرق والمشاريع والمهام والتنبيهات", "واجهة Next.js متكاملة لإدارة سير العمل العربي"],
    highlightsEn: ["Complete relational schema for Users, Teams, Projects, Tasks & Notifications", "Next.js/TypeScript workspace UI tailored for Arabic teams"]
  },
  {
    name: "RubiSpeech",
    url: "https://github.com/Abo5/RubiSpeech",
    lang: "Ruby",
    langs: ["Ruby"],
    domain: "libraries",
    stars: 0,
    pushedAt: "2025-03-09",
    ar: "حزمة RubyGem خفيفة لتحويل النص إلى كلام (TTS) لتطبيقات الذكاء الاصطناعي وتعمل تلقائياً على Windows وmacOS وLinux.",
    en: "Cross-platform RubyGem text-to-speech library for AI/NLP apps auto-adapting across Windows, macOS, and Linux.",
    highlightsAr: ["اكتشاف تلقائي لنظام التشغيل (PowerShell / say / espeak)", "منشورة على RubyGems بترخيص MIT واختبارات RSpec"],
    highlightsEn: ["Auto-detects OS backend (PowerShell / macOS say / Linux espeak)", "MIT-licensed RubyGem with examples and RSpec test suite"]
  },
  {
    name: "ghost_youtube",
    url: "https://github.com/Abo5/ghost_youtube",
    lang: "Ruby",
    langs: ["Ruby"],
    domain: "libraries",
    stars: 0,
    pushedAt: "2025-03-08",
    ar: "حزمة RubyGem لتحميل مقاطع الفيديو والصوت والترجمات النصية من YouTube وVimeo مع إدارة الجلسات.",
    en: "Lightweight RubyGem wrapping yt-dlp for downloading YouTube/Vimeo video, audio, and captions with cookie support.",
    highlightsAr: ["واجهة Ruby نظيفة لتحميل الوسائط والترجمات", "جاهزة للإدماج داخل خطوط معالجة المحتوى"],
    highlightsEn: ["Clean idiomatic Ruby API for media and subtitle extraction", "Ready for integration in media & AI transcription pipelines"]
  },
  {
    name: "tree-exporter",
    url: "https://github.com/Abo5/tree-exporter",
    lang: "Go",
    langs: ["Go"],
    domain: "systems",
    stars: 0,
    pushedAt: "2025-03-05",
    ar: "أداة سطر أوامر سريعة بلغة Go لتصدير شجرة ملفات المشاريع وتوثيق هيكلة المستودعات.",
    en: "Fast Go CLI utility for exporting clean directory tree structures for documentation and code reviews.",
    highlightsAr: ["ثنائي خفيف وسريع بلغة Go", "مفيدة لتوثيق بنية المستودعات وتمرير السياق"],
    highlightsEn: ["Lightweight single-file Go CLI utility", "Built for clean project structure documentation"]
  },
  {
    name: "AI-Models-Comparison",
    url: "https://github.com/Abo5/AI-Models-Comparison",
    lang: "TypeScript",
    langs: ["TypeScript", "CSS", "JavaScript"],
    domain: "ai",
    stars: 0,
    pushedAt: "2025-02-22",
    ar: "تطبيق ويب بـ Next.js وTypeScript لمقارنة قدرات ومواصفات نماذج الذكاء الاصطناعي جنباً إلى جنب.",
    en: "Interactive Next.js/TypeScript web app for side-by-side comparison of modern AI model capabilities.",
    highlightsAr: ["واجهة مقارنة واضحة بـ Next.js App Router", "عرض منظم للقدرات والفروقات التقنية"],
    highlightsEn: ["Structured Next.js App Router comparison workspace", "Clean presentation of model specs and tradeoffs"]
  },
  {
    name: "simple-dashboard",
    url: "https://github.com/Abo5/simple-dashboard",
    lang: "TypeScript",
    langs: ["TypeScript", "CSS", "JavaScript"],
    domain: "web",
    stars: 0,
    pushedAt: "2025-02-11",
    ar: "لوحة تحكم إدارية نظيفة ومبسطة مبنية بـ React وNext.js وTypeScript.",
    en: "Clean, modular administrative dashboard built with React, Next.js, and TypeScript.",
    highlightsAr: ["بنية مكونات معيارية واضحة", "تجاوب كامل مع مختلف قياسات الشاشات"],
    highlightsEn: ["Modular component structure with TypeScript safety", "Responsive layout across desktop and mobile"]
  },
  {
    name: "dashboard-ui",
    url: "https://github.com/Abo5/dashboard-ui",
    lang: "TypeScript",
    langs: ["TypeScript", "CSS", "JavaScript"],
    domain: "web",
    stars: 0,
    pushedAt: "2025-02-07",
    ar: "مجموعة واجهات لوحات تحكم تفاعلية مبنية بـ TypeScript وReact لاستعراض البيانات والإحصاءات.",
    en: "Interactive TypeScript & React dashboard UI showcase designed for analytics and operational metrics.",
    highlightsAr: ["مكونات لوحة تحكم قابلة لإعادة الاستخدام", "تنسيق نظيف ووضوح في عرض البيانات"],
    highlightsEn: ["Reusable analytics UI components", "Focused on clarity and scannable hierarchy"]
  },
  {
    name: "readlines",
    url: "https://github.com/Abo5/readlines",
    lang: "Ruby",
    langs: ["Ruby"],
    domain: "libraries",
    stars: 0,
    pushedAt: "2025-01-09",
    ar: "حزمة RubyGem متقدمة لمعالجة الملفات النصية وCSV وJSON: بحث بأنماط متعددة، فرز، تقسيم، دمج، وتحويل ترميز.",
    en: "Comprehensive RubyGem for reading, searching, splitting, merging, encoding, and transforming text, CSV, and JSON files.",
    highlightsAr: ["أكثر من 15 عملية متقدمة على الملفات النصية وCSV", "حزمة RubyGems موثّقة مع RSpec وCI"],
    highlightsEn: ["15+ text, CSV, and JSON file processing utilities", "Published RubyGem with RSpec tests and GitHub Actions"]
  },
  {
    name: "arabic-wordify",
    url: "https://github.com/Abo5/arabic-wordify",
    lang: "Ruby",
    langs: ["Ruby"],
    domain: "libraries",
    stars: 0,
    pushedAt: "2024-12-13",
    ar: "الإصدار الأصلي كحزمة RubyGem لتحويل الأرقام العربية والإنجليزية حتى 10^24 إلى كلمات عربية صحيحة.",
    en: "Original RubyGem converting Arabic and English integers up to a septillion (10^24) into Arabic words.",
    highlightsAr: ["تحويل تلقائي للأرقام العربية ٠-٩ ومعالجة الأخطاء", "اختبارات تغطية مؤتمتة عبر Coveralls وCI"],
    highlightsEn: ["Automatic Arabic numeral normalization and strict validation", "Automated test coverage via Coveralls and CI"]
  },
  {
    name: "rubber-ducky",
    url: "https://github.com/Abo5/rubber-ducky",
    lang: "Ruby",
    langs: ["Ruby"],
    domain: "security",
    stars: 2,
    pushedAt: "2024-11-15",
    ar: "حزمة RubyGem مفتوحة المصدر (★2) لترميز وفك ترميز سكربتات Rubber Ducky الثنائية لاختبارات الأمن السيبراني المرخصة.",
    en: "Published RubyGem (2 stars) providing an ergonomic Ruby interface to encode and decode Rubber Ducky binary payloads for authorized security testing.",
    highlightsAr: ["منشورة رسمياً على RubyGems بترخيص MIT", "توثيق شامل وإرشادات مساهمة وCI"],
    highlightsEn: ["Published MIT-licensed RubyGem with CI", "Clean binary encode/decode API for security workflows"]
  },
  {
    name: "rails-openai-chatgpt-3.5",
    url: "https://github.com/Abo5/rails-openai-chatgpt-3.5",
    lang: "Ruby",
    langs: ["Ruby", "HTML", "JavaScript", "Shell"],
    domain: "ai",
    stars: 0,
    pushedAt: "2024-11-11",
    ar: "تطبيق محادثة ذكاء اصطناعي متكامل مبني بـ Ruby on Rails وواجهة OpenAI ChatGPT 3.5 Turbo.",
    en: "Full-stack AI chat web application built with Ruby on Rails integrated with the OpenAI GPT-3.5 Turbo API.",
    highlightsAr: ["تطبيق Rails كامل مع Procfile.dev للتشغيل المحلي", "واجهة محادثة تفاعلية مع API الذكاء الاصطناعي"],
    highlightsEn: ["Complete Rails web app with Procfile.dev workflow", "Real-time prompt/response chat interface"]
  },
  {
    name: "rcrypto",
    url: "https://github.com/Abo5/rcrypto",
    lang: "Ruby",
    langs: ["Ruby"],
    domain: "libraries",
    stars: 0,
    pushedAt: "2024-10-18",
    ar: "مكتبة تشفير مخصصة بلغة Ruby تدعم خوارزميات XOR وCaesar وSubstitution بواجهة برمجية نظيفة واختبارات RSpec.",
    en: "Custom Ruby encryption library implementing XOR, Caesar, and substitution ciphers with clean API and specs.",
    highlightsAr: ["تطبيق عملي لخوارزميات التشفير الكلاسيكية في Ruby", "مغطاة باختبارات وحدة RSpec وتكامل CI"],
    highlightsEn: ["Clean modular cipher implementations in pure Ruby", "Backed by RSpec test suite and CI workflow"]
  },
  {
    name: "modern-blog-platform-ruby-on-rails",
    url: "https://github.com/Abo5/modern-blog-platform-ruby-on-rails",
    lang: "Ruby",
    langs: ["Ruby", "HTML", "C"],
    domain: "web",
    stars: 0,
    pushedAt: "2024-10-05",
    ar: "منصة تدوين حديثة بـ Ruby on Rails 7.2 مع مصادقة آمنة وصلاحيات أدوار (RBAC) ونشر Docker.",
    en: "Responsive Ruby on Rails 7.2 blog platform featuring secure authentication, role-based access control (RBAC), and Docker support.",
    highlightsAr: ["صلاحيات أدوار منفصلة للمديرين والقراء", "Ruby 3.3 + Rails 7.2 + RuboCop + Dockerfile"],
    highlightsEn: ["Role-based access control separating admins and readers", "Ruby 3.3, Rails 7.2, RuboCop linting, and Docker ready"]
  },
  {
    name: "e-commerce-api-rails",
    url: "https://github.com/Abo5/e-commerce-api-rails",
    lang: "Ruby",
    langs: ["Ruby", "Dockerfile", "HTML", "CSS"],
    domain: "web",
    stars: 0,
    pushedAt: "2024-08-17",
    ar: "واجهة API تجارية متكاملة بـ Ruby on Rails وPostgreSQL تدير المنتجات والطلبات والمراجعات مع مصادقة Devise وJWT.",
    en: "Scalable Ruby on Rails e-commerce REST API backed by PostgreSQL with categories, orders, reviews, versioning, and Devise + JWT authentication.",
    highlightsAr: ["دعم إصدارات الـ API وعمليات CRUD كاملة للطلبات والمنتجات", "مصادقة Devise + JWT وقاعدة بيانات PostgreSQL وحاوية Docker"],
    highlightsEn: ["API versioning with full CRUD across products, orders & reviews", "Devise + JWT auth, PostgreSQL persistence, and Docker setup"]
  },
  {
    name: "DevOps-mail",
    url: "https://github.com/Abo5/DevOps-mail",
    lang: "Ruby",
    langs: ["Ruby"],
    domain: "systems",
    stars: 0,
    pushedAt: "2024-07-28",
    ar: "سكربت Ruby لأتمتة تنبيهات المراقبة والتقارير اليومية في بيئات DevOps عبر البريد الإلكتروني.",
    en: "Ruby DevOps automation utility for operational alerting, monitoring notifications, and daily report emails.",
    highlightsAr: ["أتمتة إرسال تنبيهات البنية التحتية والتقارير اليومية", "خفيف وسهل الدمج في مهام Cron وCI/CD"],
    highlightsEn: ["Automates DevOps monitoring alerts and daily digests", "Drop-in integration for Cron and CI/CD pipelines"]
  },
  {
    name: "Phone-Info",
    url: "https://github.com/Abo5/Phone-Info",
    lang: "Ruby",
    langs: ["HTML", "Ruby", "Dockerfile", "CSS"],
    domain: "web",
    stars: 0,
    pushedAt: "2024-07-21",
    ar: "تطبيق ويب بـ Ruby on Rails وJavaScript لتحليل والتحقق من بيانات أرقام الهواتف في السعودية ومصر والإمارات.",
    en: "Ruby on Rails & JavaScript web application providing carrier and regional lookup for Saudi Arabia, Egypt, and UAE phone numbers.",
    highlightsAr: ["مخصص لأرقام السعودية والإمارات ومصر", "مبني بـ Rails مع دعم النشر عبر Docker"],
    highlightsEn: ["Tailored for Saudi, UAE, and Egyptian numbering plans", "Containerized Rails application with JavaScript UI"]
  },
  {
    name: "library",
    url: "https://github.com/Abo5/library",
    lang: "Ruby",
    langs: ["Ruby", "HTML", "CSS", "JavaScript"],
    domain: "web",
    stars: 0,
    pushedAt: "2024-07-21",
    ar: "تطبيق مكتبة رقمية متكامل بـ Ruby on Rails مع واجهة API لإدارة الكتب وتصفحها.",
    en: "Digital library web application and REST API built with Ruby on Rails for managing and browsing book catalogs.",
    highlightsAr: ["إدارة كاملة لفهرس الكتب مع واجهة API", "جاهز للتشغيل عبر Docker"],
    highlightsEn: ["Full book catalog management paired with REST API", "Dockerized Rails 7 architecture"]
  },
  {
    name: "shodany",
    url: "https://github.com/Abo5/shodany",
    lang: "Ruby",
    langs: ["Ruby"],
    domain: "security",
    stars: 2,
    pushedAt: "2024-06-01",
    ar: "مكتبة Ruby مفتوحة المصدر (★2) للتفاعل مع واجهة Shodan API مع توثيق Yard واختبارات RSpec وتكامل CI.",
    en: "Published Ruby library (2 stars) for interacting with the Shodan API featuring Yard Docs, RSpec tests, and GitHub Actions CI.",
    highlightsAr: ["منشورة على RubyGems بوثائق Yard Docs رسمية", "تغطية اختبارات وتكامل مستمر CI"],
    highlightsEn: ["Published on RubyGems with full Yard API documentation", "Backed by RSpec test suite and GitHub Actions CI"]
  },
  {
    name: "voice-ai",
    url: "https://github.com/Abo5/voice-ai",
    lang: "Ruby",
    langs: ["HTML", "Ruby", "CSS", "JavaScript"],
    domain: "ai",
    stars: 0,
    pushedAt: "2024-05-11",
    ar: "تطبيق ويب صوتي بالذكاء الاصطناعي مبني بـ Ruby on Rails لتحويل وتوليد المقاطع الصوتية.",
    en: "Voice AI web application engineered with Ruby on Rails and Docker for interactive speech synthesis.",
    highlightsAr: ["واجهة ويب تفاعلية لتوليد الصوت بالذكاء الاصطناعي", "خلفية Ruby on Rails مهيأة بـ Docker"],
    highlightsEn: ["Interactive voice generation web UI", "Dockerized Ruby on Rails backend"]
  },
  {
    name: "Saudi-Info-Person-Generator-Rails",
    url: "https://github.com/Abo5/Saudi-Info-Person-Generator-Rails",
    lang: "Ruby",
    langs: ["Ruby", "HTML", "Dockerfile", "JavaScript"],
    domain: "web",
    stars: 0,
    pushedAt: "2024-04-15",
    ar: "تطبيق Ruby on Rails لتوليد بيانات تجريبية واقعية متوافقة مع الخصائص الديموغرافية السعودية لمهندسي الاختبار والمطورين.",
    en: "Ruby on Rails developer tool generating realistic mock personal profiles tailored to Saudi Arabian demographic formats for QA and testing.",
    highlightsAr: ["موجّه خصيصاً للمطورين ومهندسي الاختبار في السوق السعودي", "توليد سريع لبيانات تجريبية آمنة بدون بيانات حقيقية"],
    highlightsEn: ["Purpose-built for Saudi QA and software testing teams", "Generates safe synthetic test datasets via Dockerized Rails"]
  },
  {
    name: "Advanced-Password-Strength-rubyonrails",
    url: "https://github.com/Abo5/Advanced-Password-Strength-rubyonrails",
    lang: "HTML",
    langs: ["HTML", "Ruby"],
    domain: "security",
    stars: 0,
    pushedAt: "2024-03-18",
    ar: "مكوّن Ruby on Rails لتقييم قوة كلمات المرور لحظياً وتقديم تغذية راجعة فورية للمستخدمين.",
    en: "Ruby on Rails real-time password strength evaluation interface providing instant visual security feedback.",
    highlightsAr: ["تقييم فوري لقوة كلمة المرور مع قوالب متعددة", "سهل الدمج داخل نماذج المصادقة في Rails"],
    highlightsEn: ["Instant client-side strength analysis with multiple view templates", "Ready to embed into Rails authentication forms"]
  },
  {
    name: "QRCodeApp-RubyonRails",
    url: "https://github.com/Abo5/QRCodeApp-RubyonRails",
    lang: "Ruby",
    langs: ["Ruby", "HTML", "Dockerfile", "JavaScript"],
    domain: "web",
    stars: 1,
    pushedAt: "2024-03-12",
    ar: "تطبيق Ruby on Rails (★1) لتوليد وتحميل رموز QR لأي رابط للاستخدام التجاري والتسويقي.",
    en: "Ruby on Rails QR code generator (1 star) creating downloadable QR codes for URLs, business cards, and marketing.",
    highlightsAr: ["توليد وتنزيل فوري لرموز QR لأي رابط", "تطبيق Rails كامل مع Dockerfile"],
    highlightsEn: ["Instant QR generation and download workflow", "Containerized Rails application"]
  },
  {
    name: "WebFuzzGoRuby",
    url: "https://github.com/Abo5/WebFuzzGoRuby",
    lang: "Go",
    langs: ["Go", "Ruby"],
    domain: "security",
    stars: 0,
    pushedAt: "2024-01-28",
    ar: "أداتا فحص Web Fuzzing عالية الكفاءة مكتوبتان بلغتي Go وRuby لاختبار أمن تطبيقات الويب مع توثيق كامل.",
    en: "Dual-implementation web fuzzing toolkit written in both Go and Ruby for authorized web security testing with full documentation.",
    highlightsAr: ["تنفيذ مزدوج متكافئ بـ Go للسرعة وRuby للمرونة", "ملف DOCUMENTATION.md شامل وقوائم أخطاء مرجعية"],
    highlightsEn: ["Parallel Go (concurrency) and Ruby implementations", "Includes dedicated DOCUMENTATION.md and reference lists"]
  }
];

export const CAPABILITIES = [
  {
    num: "01",
    ar: {
      title: "هندسة أنظمة الذكاء الاصطناعي الموثّقة",
      desc: "تصميم خطوط ذكاء اصطناعي إنتاجية تفرض التحقق الحتمي (Deterministic Grounding)، أنظمة الوكلاء المتعددين (Multi-Agent)، وتكامل MCP وOllama وChromaDB مع ضبط التكلفة والجودة."
    },
    en: {
      title: "Grounded AI Systems & Multi-Agent Pipelines",
      desc: "Building production AI platforms with deterministic grounding gates, multi-agent orchestration, local/cloud LLM abstractions (Ollama, Claude, NVIDIA AI), and MCP integrations."
    },
    stack: ["Python", "FastAPI", "Go", "Ollama", "ChromaDB", "MCP"]
  },
  {
    num: "02",
    ar: {
      title: "الأنظمة عالية الأداء والبنية التحتية",
      desc: "بناء خدمات خلفية وأدوات سطر أوامر ووسطاء اتصال مشفّرين بـ Rust وGo مع استهلاك موارد منخفض، ونشر موثوق عبر Docker وsystemd وCI/CD وبيئات معزولة (Airgapped)."
    },
    en: {
      title: "High-Performance Systems & E2E Infrastructure",
      desc: "Engineering low-footprint Rust daemons, concurrent Go APIs and zero-knowledge WebSocket relays, systemd services, and reproducible Docker / airgapped deployments."
    },
    stack: ["Rust", "Go", "PostgreSQL", "SQLite", "Docker", "Linux"]
  },
  {
    num: "03",
    ar: {
      title: "تطبيقات الويب المتكاملة والجوال العربي",
      desc: "تطوير منصات ويب بـ TypeScript / Next.js وRuby on Rails و.NET، وتطبيقات iOS بـ React Native وSwift مع عناية فائقة باللغة العربية (RTL) والعمل دون اتصال وإمكانية الوصول."
    },
    en: {
      title: "Full-Stack Web & Arabic-First Mobile Apps",
      desc: "Shipping full-stack products across Next.js/TypeScript, Ruby on Rails, and .NET, plus offline-first React Native & Swift iOS apps with rigorous RTL typography and WCAG 2.2 AA compliance."
    },
    stack: ["TypeScript", "Next.js", "Ruby on Rails", "Swift", ".NET C#"]
  },
  {
    num: "04",
    ar: {
      title: "أمن تطبيقات الجوال والمكتبات المفتوحة",
      desc: "تطوير أدوات التحليل الثابت والديناميكي لتطبيقات APK/IPA وتكامل Frida، إلى جانب هندسة حزم مفتوحة المصدر خالية من الاعتماديات ومغطاة باختبارات تلقائية وتوثيق واضح."
    },
    en: {
      title: "Mobile Security Tooling & Open-Source Libraries",
      desc: "Authoring zero-dependency APK/IPA security reconnaissance tools, Frida/Objection automation, and well-tested open-source Go modules and RubyGems with clean public APIs."
    },
    stack: ["APK/IPA", "Frida", "RubyGems", "Go Modules", "QA / RSpec"]
  }
];

export const TIMELINE = [
  {
    period: "2026",
    ar: {
      title: "الأنظمة الموزّعة، الذكاء الاصطناعي الحتمي، وتطبيقات iOS",
      desc: "بناء Traceo (TADQEEQ) للتحقق الحتمي من اختبارات الـ API، نظام Raspberry Pi Monitor بـ Rust وGo وExpo، تطبيق «آناء» لـ iOS بـ 129 اختباراً، منصة Odysseus Go بـ MCP، أداة mobrecon-go، مرصاد الأخبار، ومكتبة arabic-wordify-go."
    },
    en: {
      title: "Distributed Systems, Grounded AI & Offline iOS",
      desc: "Shipped Traceo (BO-07 grounding gate), Raspberry Pi Monitor (Rust/Go/iOS E2E RDP), Anaa monochrome iOS app (129 tests), Odysseus Go MCP workspace, mobrecon-go, Mersad News, Medi multi-agent moderation, and arabic-wordify-go."
    }
  },
  {
    period: "2025",
    ar: {
      title: "التوسّع إلى TypeScript وNext.js و.NET C# وتكامل Go",
      desc: "تطوير منصة إدارة المشاريع «مِنهَج»، منصات البث ولوحات التحكم بـ Next.js وTypeScript، خدمات .NET C# MVC وWeb API، أداة tree-exporter بـ Go، ونشر حزم RubiSpeech وreadlines وghost_youtube."
    },
    en: {
      title: "Full-Stack Expansion: Next.js, .NET C# & Go",
      desc: "Built Minhaj project platform, streaming & dashboard suites in Next.js/TypeScript, .NET C# MVC & REST APIs, Go CLI utilities, and published RubiSpeech, readlines, and ghost_youtube gems."
    }
  },
  {
    period: "2024",
    ar: {
      title: "منظومة Ruby on Rails وحزم RubyGems وأدوات الأمن",
      desc: "إطلاق حزم مفتوحة المصدر على RubyGems (shodany ★2، arabic-wordify، rubber-ducky ★2، rcrypto)، بناء واجهات تجارة إلكترونية بـ Rails وPostgreSQL، أداة WebFuzzGoRuby، وأدوات مخصصة للسوق السعودي."
    },
    en: {
      title: "Ruby on Rails Platforms, RubyGems & Security Tooling",
      desc: "Published shodany, arabic-wordify, rubber-ducky, and rcrypto gems; built Dockerized Rails e-commerce & blog platforms, WebFuzzGoRuby fuzzers, and Saudi-localized developer tools."
    }
  },
  {
    period: "2018 — 2023",
    ar: {
      title: "التأسيس البرمجي وهندسة الشبكات والسكربتات",
      desc: "الانطلاق على GitHub وبناء الأساس الصلب في Ruby وPython وElixir وهندسة الشبكات وأتمتة بيئات Linux واختبار الأنظمة."
    },
    en: {
      title: "Programming Foundations, Scripting & Systems",
      desc: "Joined GitHub in 2018 and built core fundamentals across Ruby, Python, Elixir, Linux systems automation, and network security concepts."
    }
  }
];
