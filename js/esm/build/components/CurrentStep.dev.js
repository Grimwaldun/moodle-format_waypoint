var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * Detail of the step the user is working on.
 *
 * @module     format_waypoint/components/CurrentStep
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useStrings } from "../common/strings";
import { useState } from "react";
import { initialPart, showsParts } from "../common/parts";
import ActivityList from "./ActivityList";
import FormattedContent from "./FormattedContent";
import Icon from "./Icon";
import PartPath from "./PartPath";
function CurrentStep({ step, focusmode, display = "merged", showStats = false }) {
  const t = useStrings();
  const [part, setPart] = useState(() => initialPart(step.parts));
  const smallpath = display === "steps" && showsParts(step, display);
  const direct = step.activities.filter((activity) => activity.partid === 0);
  let list;
  if (step.activities.length === 0 && step.parts.length === 0) {
    list = /* @__PURE__ */ jsxDEV("p", { className: "waypoint-empty", children: t("ui:noactivities") }, void 0, false, {
      fileName: "public/course/format/waypoint/js/esm/src/components/CurrentStep.tsx",
      lineNumber: 51,
      columnNumber: 16
    }, this);
  } else if (smallpath) {
    list = /* @__PURE__ */ jsxDEV(Fragment, { children: [
      direct.length > 0 && /* @__PURE__ */ jsxDEV(ActivityList, { activities: direct }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/CurrentStep.tsx",
        lineNumber: 55,
        columnNumber: 39
      }, this),
      /* @__PURE__ */ jsxDEV(PartPath, { parts: step.parts, selected: part, onSelect: setPart, showStats }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/CurrentStep.tsx",
        lineNumber: 56,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV(
        ActivityList,
        {
          activities: step.activities,
          parts: step.parts,
          display,
          showStats,
          onlyPart: part
        },
        void 0,
        false,
        {
          fileName: "public/course/format/waypoint/js/esm/src/components/CurrentStep.tsx",
          lineNumber: 57,
          columnNumber: 17
        },
        this
      )
    ] }, void 0, true, {
      fileName: "public/course/format/waypoint/js/esm/src/components/CurrentStep.tsx",
      lineNumber: 54,
      columnNumber: 13
    }, this);
  } else {
    list = /* @__PURE__ */ jsxDEV(ActivityList, { activities: step.activities, parts: step.parts, display, showStats }, void 0, false, {
      fileName: "public/course/format/waypoint/js/esm/src/components/CurrentStep.tsx",
      lineNumber: 62,
      columnNumber: 16
    }, this);
  }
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
              lineNumber: 70,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("h2", { id: "waypoint-current-title", className: "waypoint-section-title", children: step.name }, void 0, false, {
              fileName: "public/course/format/waypoint/js/esm/src/components/CurrentStep.tsx",
              lineNumber: 71,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "public/course/format/waypoint/js/esm/src/components/CurrentStep.tsx",
            lineNumber: 69,
            columnNumber: 17
          }, this),
          focusmode && /* @__PURE__ */ jsxDEV("a", { className: "waypoint-secondary-button", href: step.focusurl, "data-action": "waypoint-focus", children: [
            /* @__PURE__ */ jsxDEV(Icon, { name: "focus" }, void 0, false, {
              fileName: "public/course/format/waypoint/js/esm/src/components/CurrentStep.tsx",
              lineNumber: 75,
              columnNumber: 25
            }, this),
            t("ui:focusmodeopen")
          ] }, void 0, true, {
            fileName: "public/course/format/waypoint/js/esm/src/components/CurrentStep.tsx",
            lineNumber: 74,
            columnNumber: 21
          }, this)
        ] }, void 0, true, {
          fileName: "public/course/format/waypoint/js/esm/src/components/CurrentStep.tsx",
          lineNumber: 68,
          columnNumber: 13
        }, this),
        step.summary && /* @__PURE__ */ jsxDEV(FormattedContent, { html: step.summary }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/CurrentStep.tsx",
          lineNumber: 80,
          columnNumber: 30
        }, this),
        list
      ]
    },
    void 0,
    true,
    {
      fileName: "public/course/format/waypoint/js/esm/src/components/CurrentStep.tsx",
      lineNumber: 66,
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
