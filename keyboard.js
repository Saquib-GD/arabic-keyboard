const editor = document.getElementById("editor");

/**
 * Key mapping model:
 * normal      → default
 * shift       → Shift
 * altgr       → AltGr (Ctrl + Alt)
 * shiftAltgr  → Shift + AltGr
 */
const keyMap = {
  q: { normal: "ض", shift: "َ", altgr: "ُ", shiftAltgr: "ً" },
  w: { normal: "ص", shift: "ً", altgr: "ٌ", shiftAltgr: "ٍ" },
  e: { normal: "ث", shift: "ٍ", altgr: "ِ", shiftAltgr: "ْ" },
  r: { normal: "ق", shift: "ْ" },
  t: { normal: "ف" },
  y: { normal: "غ" },
  u: { normal: "ع" },
  i: { normal: "ه" },
  o: { normal: "خ" },
  p: { normal: "ح" },

  a: { normal: "ش" },
  s: { normal: "س" },
  d: { normal: "ي" },
  f: { normal: "ب" },
  g: { normal: "ل" },
  h: { normal: "ا" },
  j: { normal: "ت" },
  k: { normal: "ن" },
  l: { normal: "م" },

  z: { normal: "ئ" },
  x: { normal: "ء" },
  c: { normal: "ؤ" },
  v: { normal: "ر" },
  b: { normal: "لا" },
  n: { normal: "ى" },
  m: { normal: "ة" },

  "1": { normal: "١" },
  "2": { normal: "٢" },
  "3": { normal: "٣" },
  "4": { normal: "٤" },
  "5": { normal: "٥" },
  "6": { normal: "٦" },
  "7": { normal: "٧" },
  "8": { normal: "٨" },
  "9": { normal: "٩" },
  "0": { normal: "٠" }
};

document.addEventListener("keydown", (e) => {
  if (document.activeElement !== editor) return;

  const key = e.key.toLowerCase();
  const map = keyMap[key];
  if (!map) return;

  const isAltGr = e.ctrlKey && e.altKey;

  let output = map.normal;

  if (e.shiftKey && isAltGr && map.shiftAltgr) {
    output = map.shiftAltgr;
  } else if (isAltGr && map.altgr) {
    output = map.altgr;
  } else if (e.shiftKey && map.shift) {
    output = map.shift;
  }

  e.preventDefault();
  editor.value += output;
  highlightKey(key);
});

function highlightKey(key) {
  const el = document.querySelector(`.key[data-key="${key}"]`);
  if (!el) return;

  el.classList.add("active");
  setTimeout(() => el.classList.remove("active"), 150);
}
