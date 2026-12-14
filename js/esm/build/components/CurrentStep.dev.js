var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * Detail of the step the user is working on.
 *
 * @module     format_waypoint/components/CurrentStep
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useStrings } from "../common/strings";
import ActivityList from "./ActivityList";
import Icon from "./Icon";
function CurrentStep({ step, focusmode }) {
  const t = useStrings();
  return /* @__PURE__ */ jsxDEV(
    "section",
    {
      className: "waypoint-panel waypoint-current",
      "aria-labelledby": "waypoint-current-title",
      "data-region": "waypoint-current",
      children: [
        /* @__PURE__ */ jsxDEV("div", { className: "waypoint-section-header", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("p", { className: "waypoint-kicker", children: t("ui:currentstep") }, void 0, false, {
              fileName: "public/course/format/waypoint/js/esm/src/components/CurrentStep.tsx",
              lineNumber: 45,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("h3", { id: "waypoint-current-title", className: "waypoint-section-title", children: step.name }, void 0, false, {
              fileName: "public/course/format/waypoint/js/esm/src/components/CurrentStep.tsx",
              lineNumber: 46,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "public/course/format/waypoint/js/esm/src/components/CurrentStep.tsx",
            lineNumber: 44,
            columnNumber: 17
          }, this),
          focusmode && /* @__PURE__ */ jsxDEV("a", { className: "waypoint-secondary-button", href: step.focusurl, "data-action": "waypoint-focus", children: [
            /* @__PURE__ */ jsxDEV(Icon, { name: "focus" }, void 0, false, {
              fileName: "public/course/format/waypoint/js/esm/src/components/CurrentStep.tsx",
              lineNumber: 50,
              columnNumber: 25
            }, this),
            t("ui:focusmodeopen")
          ] }, void 0, true, {
            fileName: "public/course/format/waypoint/js/esm/src/components/CurrentStep.tsx",
            lineNumber: 49,
            columnNumber: 21
          }, this)
        ] }, void 0, true, {
          fileName: "public/course/format/waypoint/js/esm/src/components/CurrentStep.tsx",
          lineNumber: 43,
          columnNumber: 13
        }, this),
        step.activities.length > 0 ? /* @__PURE__ */ jsxDEV(ActivityList, { activities: step.activities }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/CurrentStep.tsx",
          lineNumber: 56,
          columnNumber: 19
        }, this) : /* @__PURE__ */ jsxDEV("p", { className: "waypoint-empty", children: t("ui:noactivities") }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/CurrentStep.tsx",
          lineNumber: 57,
          columnNumber: 19
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "public/course/format/waypoint/js/esm/src/components/CurrentStep.tsx",
      lineNumber: 41,
      columnNumber: 9
    },
    this
  );
}
__name(CurrentStep, "CurrentStep");
export {
  CurrentStep as default
};
//# sourceMappingURL=CurrentStep.dev.js.map
