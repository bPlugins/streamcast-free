/**
 * Webpack loader for the shared bPlugins components (bpl-tools) that are bundled into this plugin.
 *
 * The bpl-tools source files are shared by several plugins and are never changed here. This loader only changes
 * the copy that goes into this plugin's build:
 * - The Google Fonts address in the typography helpers is removed, so no file of this plugin contains a request
 *   to fonts.googleapis.com (the plugin never loads fonts from Google; the dashboard uses system fonts).
 * - The Welcome page heading of the Pro box and the default Feature Compare texts say what Pro adds, without
 *   "Unlock" wording.
 */
const REPLACEMENTS = [
  // `https://fonts.googleapis.com/css2?family=...` template literals become an empty string.
  [/`https:\/\/fonts\.googleapis\.com[^`]*`/g, "''"],
  [/'https:\/\/fonts\.googleapis\.com[^']*'/g, "''"],
  [/"https:\/\/fonts\.googleapis\.com[^"]*"/g, "''"],
  ["'Go %s Pro & Unlock Everything!'", "'What %s Pro adds'"],
  // Default texts of the Feature Compare page (this plugin passes its own, see compareHero and compareCta).
  ["'Ready to unlock everything?'", "'Want the Pro features?'"],
  ["'See exactly what unlocks when you upgrade.'", "'The Pro column lists what the Pro version adds.'"],
];

module.exports = function freeTextLoader(source) {
  let result = source;
  REPLACEMENTS.forEach(([search, replace]) => {
    result = typeof search === "string" ? result.split(search).join(replace) : result.replace(search, replace);
  });
  return result;
};
