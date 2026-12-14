var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * One step of the map.
 *
 * @module     format_waypoint/components/StepCard
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useStrings } from "../common/strings";
import Icon from "./Icon";
const STATUS_STRINGS = {
  done: "ui:statusdone",
  current: "ui:statuscurrent",
  available: "ui:statusavailable",
  locked: "ui:statuslocked"
};
function connectorState(from, to) {
  if (from === null || to === null) {
    return "none";
  }
  if (from === "locked" || to === "locked") {
    return "locked";
  }
  return from === "done" ? "done" : "active";
}
__name(connectorState, "connectorState");
function StepCard({ step, previous, next, showStats }) {
  const t = useStrings();
  const status = t(STATUS_STRINGS[step.status]);
  const name = step.status === "locked" ? /* @__PURE__ */ jsxDEV("span", { className: "waypoint-step-name", children: step.name }, void 0, false, {
    fileName: "public/course/format/waypoint/js/esm/src/components/StepCard.tsx",
    lineNumber: 68,
    columnNumber: 11
  }, this) : /* @__PURE__ */ jsxDEV("a", { className: "waypoint-step-name stretched-link", href: step.url, children: step.name }, void 0, false, {
    fileName: "public/course/format/waypoint/js/esm/src/components/StepCard.tsx",
    lineNumber: 69,
    columnNumber: 11
  }, this);
  return /* @__PURE__ */ jsxDEV(
    "li",
    {
      className: `waypoint-step waypoint-step-${step.status}`,
      "data-region": "waypoint-step",
      "data-stepid": step.id,
      "data-status": step.status,
      "aria-current": step.status === "current" ? "step" : void 0,
      children: [
        /* @__PURE__ */ jsxDEV("div", { className: "waypoint-step-track", "aria-hidden": "true", children: [
          /* @__PURE__ */ jsxDEV("span", { className: `waypoint-connector waypoint-connector-${connectorState(previous, step.status)}` }, void 0, false, {
            fileName: "public/course/format/waypoint/js/esm/src/components/StepCard.tsx",
            lineNumber: 80,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "waypoint-node", children: [
            step.status === "done" && /* @__PURE__ */ jsxDEV(Icon, { name: "check" }, void 0, false, {
              fileName: "public/course/format/waypoint/js/esm/src/components/StepCard.tsx",
              lineNumber: 82,
              columnNumber: 48
            }, this),
            step.status === "locked" && /* @__PURE__ */ jsxDEV(Icon, { name: "lock", size: 16 }, void 0, false, {
              fileName: "public/course/format/waypoint/js/esm/src/components/StepCard.tsx",
              lineNumber: 83,
              columnNumber: 50
            }, this),
            (step.status === "current" || step.status === "available") && /* @__PURE__ */ jsxDEV("span", { children: step.number }, void 0, false, {
              fileName: "public/course/format/waypoint/js/esm/src/components/StepCard.tsx",
              lineNumber: 84,
              columnNumber: 84
            }, this)
          ] }, void 0, true, {
            fileName: "public/course/format/waypoint/js/esm/src/components/StepCard.tsx",
            lineNumber: 81,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: `waypoint-connector waypoint-connector-${connectorState(step.status, next)}` }, void 0, false, {
            fileName: "public/course/format/waypoint/js/esm/src/components/StepCard.tsx",
            lineNumber: 86,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "public/course/format/waypoint/js/esm/src/components/StepCard.tsx",
          lineNumber: 79,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "waypoint-step-card position-relative", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "waypoint-step-kicker", children: t("ui:stepof", step.number) }, void 0, false, {
            fileName: "public/course/format/waypoint/js/esm/src/components/StepCard.tsx",
            lineNumber: 89,
            columnNumber: 17
          }, this),
          name,
          /* @__PURE__ */ jsxDEV("span", { className: "waypoint-step-meta", children: [
            step.activitycount === 1 ? t("ui:activitycount") : t("ui:activitiescount", step.activitycount),
            step.duration && /* @__PURE__ */ jsxDEV(Fragment, { children: [
              " \xB7 ",
              /* @__PURE__ */ jsxDEV(Icon, { name: "clock", size: 14 }, void 0, false, {
                fileName: "public/course/format/waypoint/js/esm/src/components/StepCard.tsx",
                lineNumber: 93,
                columnNumber: 44
              }, this),
              " ",
              step.duration
            ] }, void 0, true, {
              fileName: "public/course/format/waypoint/js/esm/src/components/StepCard.tsx",
              lineNumber: 93,
              columnNumber: 39
            }, this)
          ] }, void 0, true, {
            fileName: "public/course/format/waypoint/js/esm/src/components/StepCard.tsx",
            lineNumber: 91,
            columnNumber: 17
          }, this),
          step.total > 0 && /* @__PURE__ */ jsxDEV(
            "span",
            {
              className: "waypoint-step-bar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": step.percentage,
              "aria-label": t("ui:stepcompletion", { name: step.name, percentage: step.percentage }),
              children: /* @__PURE__ */ jsxDEV("span", { style: { width: `${step.percentage}%` } }, void 0, false, {
                fileName: "public/course/format/waypoint/js/esm/src/components/StepCard.tsx",
                lineNumber: 104,
                columnNumber: 25
              }, this)
            },
            void 0,
            false,
            {
              fileName: "public/course/format/waypoint/js/esm/src/components/StepCard.tsx",
              lineNumber: 96,
              columnNumber: 21
            },
            this
          ),
          /* @__PURE__ */ jsxDEV("span", { className: "waypoint-step-status", children: [
            status,
            step.status === "current" && step.total > 0 ? ` \xB7 ${step.percentage} %` : ""
          ] }, void 0, true, {
            fileName: "public/course/format/waypoint/js/esm/src/components/StepCard.tsx",
            lineNumber: 107,
            columnNumber: 17
          }, this),
          step.status === "locked" && step.availability && /* @__PURE__ */ jsxDEV("span", { className: "waypoint-step-availability", children: step.availability }, void 0, false, {
            fileName: "public/course/format/waypoint/js/esm/src/components/StepCard.tsx",
            lineNumber: 111,
            columnNumber: 21
          }, this),
          showStats && step.completionrate !== null && /* @__PURE__ */ jsxDEV("span", { className: `waypoint-step-rate${step.dropoff ? " waypoint-step-rate-dropoff" : ""}`, children: [
            /* @__PURE__ */ jsxDEV(Icon, { name: "users", size: 14 }, void 0, false, {
              fileName: "public/course/format/waypoint/js/esm/src/components/StepCard.tsx",
              lineNumber: 115,
              columnNumber: 25
            }, this),
            " ",
            t("ui:completionrate", step.completionrate)
          ] }, void 0, true, {
            fileName: "public/course/format/waypoint/js/esm/src/components/StepCard.tsx",
            lineNumber: 114,
            columnNumber: 21
          }, this)
        ] }, void 0, true, {
          fileName: "public/course/format/waypoint/js/esm/src/components/StepCard.tsx",
          lineNumber: 88,
          columnNumber: 13
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "public/course/format/waypoint/js/esm/src/components/StepCard.tsx",
      lineNumber: 72,
      columnNumber: 9
    },
    this
  );
}
__name(StepCard, "StepCard");
export {
  connectorState,
  StepCard as default
};
//# sourceMappingURL=StepCard.dev.js.map
