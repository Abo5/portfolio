/* ==========================================================================
   ARABIC-WORDIFY LIVE SPECIMEN ENGINE
   Interactive browser demo inspired by Abo5/arabic-wordify-go & arabic-wordify
   Supports English (0-9) & Arabic (٠-٩) digits, decimals, and SAR/USD/AED/KWD
   ========================================================================== */

const ARABIC_DIGITS = {
  "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4",
  "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9",
  "٫": ".", "،": "", ",": "", " ": "", "_": ""
};

const ONES_M = [
  "", "واحد", "اثنان", "ثلاثة", "أربعة",
  "خمسة", "ستة", "سبعة", "ثمانية", "تسعة"
];

const TEENS_M = [
  "عشرة", "أحد عشر", "اثنا عشر", "ثلاثة عشر", "أربعة عشر",
  "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر"
];

const TENS = [
  "", "عشرة", "عشرون", "ثلاثون", "أربعون",
  "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"
];

const HUNDREDS = [
  "", "مئة", "مئتان", "ثلاثمئة", "أربعمئة",
  "خمسمئة", "ستمئة", "سبعمئة", "ثمانمئة", "تسعمئة"
];

const SCALES = [
  { s: "", d: "", p: "", a: "" },
  { s: "ألف", d: "ألفان", p: "آلاف", a: "ألفاً" },
  { s: "مليون", d: "مليونان", p: "ملايين", a: "مليوناً" },
  { s: "مليار", d: "ملياران", p: "مليارات", a: "ملياراً" },
  { s: "تريليون", d: "تريليونان", p: "تريليونات", a: "تريليوناً" },
  { s: "كوادريليون", d: "كوادريليونان", p: "كوادريليونات", a: "كوادريليوناً" }
];

const CURRENCIES = {
  none: null,
  SAR: {
    main: { s: "ريال سعودي", d: "ريالان سعوديان", p: "ريالات سعودية", a: "ريالاً سعودياً" },
    sub: { s: "هللة", d: "هللتان", p: "هللات", a: "هللة" }
  },
  USD: {
    main: { s: "دولار أمريكي", d: "دولاران أمريكيان", p: "دولارات أمريكية", a: "دولاراً أمريكياً" },
    sub: { s: "سنت", d: "سنتان", p: "سنتات", a: "سنتاً" }
  },
  AED: {
    main: { s: "درهم إماراتي", d: "درهمان إماراتيان", p: "دراهم إماراتية", a: "درهماً إماراتياً" },
    sub: { s: "فلس", d: "فلسان", p: "فلوس", a: "فلساً" }
  },
  KWD: {
    main: { s: "دينار كويتي", d: "ديناران كويتيان", p: "دنانير كويتية", a: "ديناراً كويتياً" },
    sub: { s: "فلس", d: "فلسان", p: "فلوس", a: "فلساً" }
  }
};

function convertUnder1000(n) {
  const parts = [];
  const h = Math.floor(n / 100);
  const rem = n % 100;
  if (h > 0) parts.push(HUNDREDS[h]);

  if (rem > 0) {
    if (rem < 10) {
      parts.push(ONES_M[rem]);
    } else if (rem < 20) {
      parts.push(TEENS_M[rem - 10]);
    } else {
      const ones = rem % 10;
      const tens = Math.floor(rem / 10);
      if (ones > 0) {
        parts.push(`${ONES_M[ones]} و${TENS[tens]}`);
      } else {
        parts.push(TENS[tens]);
      }
    }
  }
  return parts.join(" و");
}

const ONES_F = [
  "", "واحدة", "اثنتان", "ثلاث", "أربع",
  "خمس", "ست", "سبع", "ثماني", "تسع"
];

const TEENS_F = [
  "عشر", "إحدى عشرة", "اثنتا عشرة", "ثلاث عشرة", "أربع عشرة",
  "خمس عشرة", "ست عشرة", "سبع عشرة", "ثماني عشرة", "تسع عشرة"
];

function convertUnder100Feminine(n) {
  if (n < 10) return ONES_F[n];
  if (n < 20) return TEENS_F[n - 10];
  const ones = n % 10;
  const tens = Math.floor(n / 10);
  return ones > 0 ? `${ONES_F[ones]} و${TENS[tens]}` : TENS[tens];
}

function formatUnit(n, unit, isFeminine = false) {
  const mod100 = n % 100;
  if (n === 1) return unit.s;
  if (n === 2) return unit.d;
  const words = isFeminine && n < 100 ? convertUnder100Feminine(n) : integerToArabicWords(n);
  if (mod100 === 0) return `${words} ${unit.s}`;
  if (mod100 >= 3 && mod100 <= 10) return `${words} ${unit.p}`;
  return `${words} ${unit.a}`;
}

export function integerToArabicWords(numStr) {
  const clean = String(numStr).replace(/^0+(?=\d)/, "");
  if (clean === "0" || clean === "") return "صفر";

  const chunks = [];
  for (let i = clean.length; i > 0; i -= 3) {
    const start = Math.max(0, i - 3);
    chunks.push(parseInt(clean.slice(start, i), 10));
  }

  if (chunks.length > SCALES.length) {
    return null;
  }

  const parts = [];
  for (let idx = chunks.length - 1; idx >= 0; idx--) {
    const val = chunks[idx];
    if (val === 0) continue;

    if (idx === 0) {
      parts.push(convertUnder1000(val));
    } else {
      const scale = SCALES[idx];
      if (val === 1) {
        parts.push(scale.s);
      } else if (val === 2) {
        parts.push(scale.d);
      } else if (val >= 3 && val <= 10) {
        parts.push(`${convertUnder1000(val)} ${scale.p}`);
      } else {
        parts.push(`${convertUnder1000(val)} ${scale.a}`);
      }
    }
  }

  return parts.join(" و");
}

export function normalizeDigits(raw) {
  return String(raw || "")
    .trim()
    .replace(/[٠-٩٫،, _]/g, (ch) => (ch in ARABIC_DIGITS ? ARABIC_DIGITS[ch] : ch));
}

export function wordifyArabic(rawInput, currencyCode = "SAR") {
  const normalized = normalizeDigits(rawInput);
  if (!normalized) {
    return { ok: false, errorKey: "wordifyEmpty" };
  }

  const match = normalized.match(/^(-)?(\d+)(?:\.(\d+))?$/);
  if (!match) {
    return { ok: false, errorKey: "wordifyInvalid" };
  }

  const isNeg = Boolean(match[1]);
  const intPart = match[2];
  const decPart = match[3] || "";

  if (intPart.length > 18) {
    return { ok: false, errorKey: "wordifyTooLarge" };
  }

  const intWords = integerToArabicWords(intPart);
  if (!intWords) {
    return { ok: false, errorKey: "wordifyTooLarge" };
  }

  const prefix = isNeg ? "سالب " : "";
  const currency = CURRENCIES[currencyCode];

  if (!currency) {
    if (!decPart) {
      return { ok: true, text: `${prefix}${intWords}` };
    }
    const decDigits = decPart
      .slice(0, 6)
      .split("")
      .map((d) => (d === "0" ? "صفر" : ONES_M[parseInt(d, 10)]))
      .join(" ");
    return { ok: true, text: `${prefix}${intWords} فاصلة ${decDigits}` };
  }

  const intNum = BigInt(intPart);
  const subNum = decPart ? parseInt(decPart.padEnd(2, "0").slice(0, 2), 10) : 0;

  let mainText = "";
  if (intNum === 0n) {
    mainText = `صفر ${currency.main.s}`;
  } else if (intNum === 1n) {
    mainText = currency.main.s;
  } else if (intNum === 2n) {
    mainText = currency.main.d;
  } else {
    const mod100 = Number(intNum % 100n);
    if (mod100 === 0) {
      mainText = `${intWords} ${currency.main.s}`;
    } else if (mod100 >= 3 && mod100 <= 10) {
      mainText = `${intWords} ${currency.main.p}`;
    } else {
      mainText = `${intWords} ${currency.main.a}`;
    }
  }

  if (subNum > 0) {
    const subText = formatUnit(subNum, currency.sub, currencyCode === "SAR");
    return { ok: true, text: `${prefix}${mainText} و${subText} فقط لا غير` };
  }

  return { ok: true, text: `${prefix}${mainText} فقط لا غير` };
}
