// Values from the block settings end up inside a <style> block. These two helpers keep anything that could close
// the rule or the block (braces, semicolons, angle brackets, comments, url(), @import) out of it.

const UNSAFE_VALUE = /[{}<>;\\]|\/\*|\*\/|@import|url\s*\(|expression\s*\(|javascript:/i;

export const safeValue = (value, fallback = "") => {
  if (value === undefined || value === null) return fallback;
  const text = String(value).trim();
  return text === "" || UNSAFE_VALUE.test(text) ? fallback : text;
};

export const safeUrl = (value) => {
  const text = String(value ?? "").trim();
  if (text === "" || /['"()\\\s<>{};]/.test(text)) return "";
  return /^(https?:)?\/\//i.test(text) || text.startsWith("/") ? text : "";
};
