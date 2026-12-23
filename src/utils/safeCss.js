// Values from the block settings end up inside a <style> block. A colour is checked against the colour formats
// a colour can have, so nothing else (image-set(), url(), var() with a fallback, braces) can get into the rule.
// The same check runs in PHP (STREAMCAST_Shortcode::safe_color()).

const COLOR_PATTERNS = [
  /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i, // #rgb, #rgba, #rrggbb, #rrggbbaa
  /^(?:rgb|rgba|hsl|hsla)\((?:[\d.\s%,/+-]|deg|turn|rad)+\)$/i, // rgb(), rgba(), hsl(), hsla()
  /^[a-z]{3,30}$/i, // named colours and transparent
  /^var\(--wp--preset--color--[a-z0-9-]+\)$/i, // colours of the theme palette
];

const LENGTH = "\\d{1,5}(?:\\.\\d{1,3})?(?:px|%|em|rem|vw|vh|ch)?";
const WIDTH_PATTERNS = [
  new RegExp(`^${LENGTH}$`, "i"), // 450px, 100%, 30rem, 450
  /^(?:auto|max-content|min-content|fit-content)$/i,
  new RegExp(`^calc\\(\\s*${LENGTH}(?:\\s*[-+*/]\\s*${LENGTH})*\\s*\\)$`, "i"), // calc(100% - 20px)
];

// A width such as 450px, 100%, 30rem or calc(100% - 20px); a plain number means pixels, as the browser would
// otherwise ignore it. Anything else falls back to the default. The same check runs in PHP
// (STREAMCAST_Shortcode::safe_width()).
export const safeWidth = (value, fallback = "") => {
  if (typeof value !== "string" && typeof value !== "number") return fallback;
  const text = String(value).trim();
  if (!WIDTH_PATTERNS.some((pattern) => pattern.test(text))) return fallback;
  return /^\d+(?:\.\d+)?$/.test(text) ? `${text}px` : text;
};

export const safeColor = (value, fallback = "") => {
  if (typeof value !== "string") return fallback;
  const text = value.trim();
  return COLOR_PATTERNS.some((pattern) => pattern.test(text)) ? text : fallback;
};
