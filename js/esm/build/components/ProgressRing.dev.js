var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * Circular progress indicator.
 *
 * @module     format_waypoint/components/ProgressRing
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
function ProgressRing({ percentage, label, caption, size = 152 }) {
  const stroke = 14;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const value = Math.max(0, Math.min(100, percentage));
  const centre = size / 2;
  return /* @__PURE__ */ jsxDEV("div", { className: "waypoint-ring", role: "img", "aria-label": label, children: [
    /* @__PURE__ */ jsxDEV("svg", { width: size, height: size, viewBox: `0 0 ${size} ${size}`, "aria-hidden": "true", focusable: "false", children: [
      /* @__PURE__ */ jsxDEV("circle", { className: "waypoint-ring-track", cx: centre, cy: centre, r: radius, strokeWidth: stroke, fill: "none" }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/ProgressRing.tsx",
        lineNumber: 44,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV(
        "circle",
        {
          className: "waypoint-ring-value",
          cx: centre,
          cy: centre,
          r: radius,
          strokeWidth: stroke,
          fill: "none",
          strokeLinecap: "round",
          strokeDasharray: `${circumference * value / 100} ${circumference}`,
          transform: `rotate(-90 ${centre} ${centre})`
        },
        void 0,
        false,
        {
          fileName: "public/course/format/waypoint/js/esm/src/components/ProgressRing.tsx",
          lineNumber: 45,
          columnNumber: 17
        },
        this
      )
    ] }, void 0, true, {
      fileName: "public/course/format/waypoint/js/esm/src/components/ProgressRing.tsx",
      lineNumber: 43,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("span", { className: "waypoint-ring-text", children: [
      /* @__PURE__ */ jsxDEV("span", { className: "waypoint-ring-value-text", children: [
        value,
        "\xA0%"
      ] }, void 0, true, {
        fileName: "public/course/format/waypoint/js/esm/src/components/ProgressRing.tsx",
        lineNumber: 58,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("span", { className: "waypoint-ring-caption", children: caption }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/ProgressRing.tsx",
        lineNumber: 59,
        columnNumber: 17
      }, this)
    ] }, void 0, true, {
      fileName: "public/course/format/waypoint/js/esm/src/components/ProgressRing.tsx",
      lineNumber: 57,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "public/course/format/waypoint/js/esm/src/components/ProgressRing.tsx",
    lineNumber: 42,
    columnNumber: 9
  }, this);
}
__name(ProgressRing, "ProgressRing");
export {
  ProgressRing as default
};
//# sourceMappingURL=ProgressRing.dev.js.map
