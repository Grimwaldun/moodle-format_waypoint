var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * Inline icons. They are decorative: the text next to them always carries the meaning.
 *
 * @module     format_waypoint/components/Icon
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
const PATHS = {
  "check": "M20 6 9 17l-5-5",
  "lock": "M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4",
  "play": "M8 5v14l11-7z",
  "arrow-left": "M15 18l-6-6 6-6",
  "arrow-right": "M9 18l6-6-6-6",
  "clock": "M12 7v5l3 2M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z",
  "alert": "M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01",
  "users": "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  "focus": "M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4",
  "chevron-down": "M6 9l6 6 6-6",
  "chevron-right": "M9 6l6 6-6 6"
};
function Icon({ name, size = 18 }) {
  const filled = name === "play";
  return /* @__PURE__ */ jsxDEV(
    "svg",
    {
      className: `waypoint-icon waypoint-icon-${name}`,
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: filled ? "currentColor" : "none",
      stroke: filled ? "none" : "currentColor",
      strokeWidth: "2.2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      focusable: "false",
      children: /* @__PURE__ */ jsxDEV("path", { d: PATHS[name] }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/Icon.tsx",
        lineNumber: 67,
        columnNumber: 13
      }, this)
    },
    void 0,
    false,
    {
      fileName: "public/course/format/waypoint/js/esm/src/components/Icon.tsx",
      lineNumber: 54,
      columnNumber: 9
    },
    this
  );
}
__name(Icon, "Icon");
export {
  Icon as default
};
//# sourceMappingURL=Icon.dev.js.map
