var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * Map of the steps, as a path or as a grid.
 *
 * @module     format_waypoint/components/StepMap
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useState } from "react";
import { useStrings } from "../common/strings";
import StepCard from "./StepCard";
function StepMap({ steps, layout, showStats, display = "merged" }) {
  const t = useStrings();
  const [current, setCurrent] = useState(layout);
  const layouts = ["path", "grid"];
  return /* @__PURE__ */ jsxDEV("section", { className: "waypoint-map", "aria-labelledby": "waypoint-map-title", "data-region": "waypoint-map", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "waypoint-section-header", children: [
      /* @__PURE__ */ jsxDEV("div", { children: [
        /* @__PURE__ */ jsxDEV("h2", { id: "waypoint-map-title", className: "waypoint-section-title", children: t("ui:pathway") }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/StepMap.tsx",
          lineNumber: 48,
          columnNumber: 21
        }, this),
        steps.some((step) => step.status === "locked") && /* @__PURE__ */ jsxDEV("p", { className: "waypoint-section-subtitle", children: t("ui:nextstep") }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/StepMap.tsx",
          lineNumber: 50,
          columnNumber: 25
        }, this)
      ] }, void 0, true, {
        fileName: "public/course/format/waypoint/js/esm/src/components/StepMap.tsx",
        lineNumber: 47,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "waypoint-toggle", role: "group", "aria-label": t("ui:viewlayout"), children: layouts.map((value) => /* @__PURE__ */ jsxDEV(
        "button",
        {
          type: "button",
          className: "waypoint-toggle-button",
          "aria-pressed": current === value,
          onClick: () => setCurrent(value),
          "data-action": `waypoint-layout-${value}`,
          children: t(value === "path" ? "ui:layoutpath" : "ui:layoutgrid")
        },
        value,
        false,
        {
          fileName: "public/course/format/waypoint/js/esm/src/components/StepMap.tsx",
          lineNumber: 55,
          columnNumber: 25
        },
        this
      )) }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/StepMap.tsx",
        lineNumber: 53,
        columnNumber: 17
      }, this)
    ] }, void 0, true, {
      fileName: "public/course/format/waypoint/js/esm/src/components/StepMap.tsx",
      lineNumber: 46,
      columnNumber: 13
    }, this),
    steps.length === 0 ? /* @__PURE__ */ jsxDEV("p", { className: "waypoint-empty", children: t("ui:noactivities") }, void 0, false, {
      fileName: "public/course/format/waypoint/js/esm/src/components/StepMap.tsx",
      lineNumber: 69,
      columnNumber: 19
    }, this) : /* @__PURE__ */ jsxDEV("ol", { className: `waypoint-steps waypoint-steps-${current}`, children: steps.map((step, index) => /* @__PURE__ */ jsxDEV(
      StepCard,
      {
        step,
        previous: index > 0 ? steps[index - 1].status : null,
        next: index < steps.length - 1 ? steps[index + 1].status : null,
        showStats,
        display
      },
      step.id,
      false,
      {
        fileName: "public/course/format/waypoint/js/esm/src/components/StepMap.tsx",
        lineNumber: 73,
        columnNumber: 29
      },
      this
    )) }, void 0, false, {
      fileName: "public/course/format/waypoint/js/esm/src/components/StepMap.tsx",
      lineNumber: 71,
      columnNumber: 21
    }, this)
  ] }, void 0, true, {
    fileName: "public/course/format/waypoint/js/esm/src/components/StepMap.tsx",
    lineNumber: 45,
    columnNumber: 9
  }, this);
}
__name(StepMap, "StepMap");
export {
  StepMap as default
};
//# sourceMappingURL=StepMap.dev.js.map
