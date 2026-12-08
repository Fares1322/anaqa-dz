/**
 * ANAQA-DZ — Shared Firebase configuration & helpers
 * Keep this file as the single source of truth for Firebase settings.
 * Do NOT put admin secrets or passwords here.
 */

export const firebaseConfig = {
  apiKey: "AIzaSyBKNUNF8oo9hpTx0DQOpY6Tnj6Qs-GtA5I",
  authDomain: "anaqa-dz.firebaseapp.com",
  projectId: "anaqa-dz",
  storageBucket: "anaqa-dz.firebasestorage.app",
  messagingSenderId: "995311791957",
  appId: "1:995311791957:web:c2c8ee1d6a89745f1e49dc"
};

/** Order status labels (Arabic) */
export const STATUS_LABELS = {
  new: 'جديد',
  reviewing: 'قيد المعالجة',
  confirmed: 'مؤكد',
  delivered: 'تم التسليم',
  cancelled: 'ملغى'
};

export const STATUS_BADGE = {
  new: 'badge-new',
  reviewing: 'badge-reviewing',
  confirmed: 'badge-confirmed',
  delivered: 'badge-delivered',
  cancelled: 'badge-cancelled'
};

export const STATUS_BORDER = {
  new: 'status-border-new',
  reviewing: 'status-border-reviewing',
  confirmed: 'status-border-confirmed',
  delivered: 'status-border-delivered',
  cancelled: 'status-border-cancelled'
};

/** Escape HTML to prevent XSS */
export function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

/** Safe image URL (http/https only) */
export function safeImageUrl(value) {
  try {
    const url = new URL(String(value || ''), window.location.href);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
}

/** Format money in Algerian style */
export function money(n) {
  return `${Number(n || 0).toLocaleString('ar-DZ')} د.ج`;
}

/** Convert Firestore timestamp / date to Date */
export function asDate(value) {
  if (!value) return null;
  if (value.toDate) return value.toDate();
  const d = new Date(value);
  return isNaN(d) ? null : d;
}

/** Locale date string */
export function dateText(value) {
  const d = asDate(value);
  return d ? d.toLocaleString('ar-DZ') : 'غير مسجل';
}

/** Parse color string "name:hex" or plain name */
export function parseColor(raw) {
  const COLOR_MAP = {
    'أسود': '#1a1a1a', 'اسود': '#1a1a1a', 'black': '#1a1a1a',
    'أبيض': '#ffffff', 'ابيض': '#ffffff', 'white': '#ffffff',
    'أحمر': '#e74c3c', 'احمر': '#e74c3c', 'red': '#e74c3c',
    'أزرق': '#2980b9', 'ازرق': '#2980b9', 'blue': '#2980b9',
    'كحلي': '#1b2631', 'أزرق داكن': '#1b2631', 'navy': '#1b2631',
    'سماوي': '#5dade2', 'لبني': '#85c1e9',
    'أخضر': '#27ae60', 'اخضر': '#27ae60', 'green': '#27ae60',
    'زيتي': '#556b2f', 'olive': '#556b2f',
    'أصفر': '#f1c40f', 'اصفر': '#f1c40f', 'yellow': '#f1c40f',
    'برتقالي': '#e67e22', 'orange': '#e67e22',
    'بني': '#6e2c00', 'brown': '#6e2c00',
    'بيج': '#e5d3b3', 'beige': '#e5d3b3', 'كريمي': '#f5eef8',
    'رمادي': '#7f8c8d', 'رصاصي': '#7f8c8d', 'grey': '#7f8c8d', 'gray': '#7f8c8d',
    'وردي': '#f1948a', 'زهري': '#ff69b4', 'pink': '#ff69b4',
    'بنفسجي': '#8e44ad', 'موف': '#9b59b6', 'purple': '#8e44ad',
    'ذهبي': '#d4af37', 'gold': '#d4af37',
    'فضي': '#bdc3c7', 'silver': '#bdc3c7',
    'عنابي': '#7b241c', 'بوردو': '#641e16', 'maroon': '#641e16'
  };
  const str = String(raw || '').trim();
  if (str.includes(':')) {
    const [name, hex] = str.split(':');
    return { name: name.trim(), hex: hex.trim() };
  }
  if (/^#[0-9a-fA-F]{3,6}$/.test(str)) {
    return { name: str, hex: str };
  }
  const normalized = str.toLowerCase();
  return { name: str, hex: COLOR_MAP[normalized] || '#95a5a6' };
}

/** Algerian wilayas list */
export const WILAYAS = [
  { code: "01", name: "01 - أدرار" }, { code: "02", name: "02 - الشلف" },
  { code: "03", name: "03 - الأغواط" }, { code: "04", name: "04 - أم البواقي" },
  { code: "05", name: "05 - باتنة" }, { code: "06", name: "06 - بجاية" },
  { code: "07", name: "07 - بسكرة" }, { code: "08", name: "08 - بشار" },
  { code: "09", name: "09 - البليدة" }, { code: "10", name: "10 - البويرة" },
  { code: "11", name: "11 - تمنراست" }, { code: "12", name: "12 - تبسة" },
  { code: "13", name: "13 - تلمسان" }, { code: "14", name: "14 - تيارت" },
  { code: "15", name: "15 - تيزي وزو" }, { code: "16", name: "16 - الجزائر" },
  { code: "17", name: "17 - الجلفة" }, { code: "18", name: "18 - جيجل" },
  { code: "19", name: "19 - سطيف" }, { code: "20", name: "20 - سعيدة" },
  { code: "21", name: "21 - سكيكدة" }, { code: "22", name: "22 - سيدي بلعباس" },
  { code: "23", name: "23 - عنابة" }, { code: "24", name: "24 - قالمة" },
  { code: "25", name: "25 - قسنطينة" }, { code: "26", name: "26 - المدية" },
  { code: "27", name: "27 - مستغانم" }, { code: "28", name: "28 - المسيلة" },
  { code: "29", name: "29 - معسكر" }, { code: "30", name: "30 - ورقلة" },
  { code: "31", name: "31 - وهران" }, { code: "32", name: "32 - البيض" },
  { code: "33", name: "33 - إليزي" }, { code: "34", name: "34 - برج بوعريريج" },
  { code: "35", name: "35 - بومرداس" }, { code: "36", name: "36 - الطارف" },
  { code: "37", name: "37 - تندوف" }, { code: "38", name: "38 - تيسمسيلت" },
  { code: "39", name: "39 - الوادي" }, { code: "40", name: "40 - خنشلة" },
  { code: "41", name: "41 - سوق أهراس" }, { code: "42", name: "42 - تيبازة" },
  { code: "43", name: "43 - ميلة" }, { code: "44", name: "44 - عين الدفلى" },
  { code: "45", name: "45 - النعامة" }, { code: "46", name: "46 - عين تموشنت" },
  { code: "47", name: "47 - غرداية" }, { code: "48", name: "48 - غليزان" },
  { code: "49", name: "49 - تيميمون" }, { code: "50", name: "50 - برج باجي مختار" },
  { code: "51", name: "51 - أولاد جلال" }, { code: "52", name: "52 - بني عباس" },
  { code: "53", name: "53 - عين صالح" }, { code: "54", name: "54 - عين قزام" },
  { code: "55", name: "55 - تقرت" }, { code: "56", name: "56 - جانت" },
  { code: "57", name: "57 - المغير" }, { code: "58", name: "58 - المنيعة" }
];

/** Period bounds helper for reports/stats */
export function periodBounds(period, raw) {
  if (period === 'all') return [null, null];
  const base = raw ? new Date(raw + (raw.length === 4 ? '-06-15' : raw.length === 7 ? '-01' : '') + (raw.includes('T') ? '' : 'T12:00:00')) : new Date();
  let start = new Date(base), end = new Date(base);
  if (period === 'day') {
    start.setHours(0, 0, 0, 0);
    end.setHours(23, 59, 59, 999);
  } else if (period === 'week') {
    const day = (base.getDay() + 6) % 7;
    start.setDate(base.getDate() - day);
    start.setHours(0, 0, 0, 0);
    end = new Date(start);
    end.setDate(start.getDate() + 6);
    end.setHours(23, 59, 59, 999);
  } else if (period === 'month') {
    start = new Date(base.getFullYear(), base.getMonth(), 1);
    end = new Date(base.getFullYear(), base.getMonth() + 1, 0, 23, 59, 59, 999);
  } else if (period === 'year') {
    start = new Date(base.getFullYear(), 0, 1);
    end = new Date(base.getFullYear(), 11, 31, 23, 59, 59, 999);
  } else if (period === 'custom') {
    return [null, null]; // handled externally
  }
  return [start, end];
}

export function inBounds(value, bounds) {
  const d = asDate(value);
  return !!d && (!bounds[0] || d >= bounds[0]) && (!bounds[1] || d <= bounds[1]);
}
