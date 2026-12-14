var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * Helpers for the language strings resolved by the server.
 *
 * @module     format_waypoint/common/format
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
function fill(template, params) {
  if (params === void 0) {
    return template;
  }
  if (typeof params === "object") {
    return template.replace(
      /\{\$a->(\w+)\}/g,
      (match, key) => Object.prototype.hasOwnProperty.call(params, key) ? String(params[key]) : match
    );
  }
  return template.split("{$a}").join(String(params));
}
__name(fill, "fill");
function translator(strings) {
  return (identifier, params) => fill(strings[identifier] ?? identifier, params);
}
__name(translator, "translator");
export {
  fill,
  translator
};
//# sourceMappingURL=format.dev.js.map
