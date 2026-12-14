var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * Focus mode: the activities of one step, one at a time.
 *
 * Moving from one activity to the next inside the activities themselves is handled by the core linear navigation.
 *
 * @module     format_waypoint/components/FocusView
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useState } from "react";
import { useStrings } from "../common/strings";
import ActivityList from "./ActivityList";
import Icon from "./Icon";
function initialIndex(activities) {
  const next = activities.findIndex((activity) => activity.next);
  if (next >= 0) {
    return next;
  }
  const incomplete = activities.findIndex((activity) => activity.tracked && activity.completion !== "complete");
  return incomplete >= 0 ? incomplete : 0;
}
__name(initialIndex, "initialIndex");
function FocusView({ step, nextStep, backurl }) {
  const t = useStrings();
  const [index, setIndex] = useState(() => initialIndex(step.activities));
  const activity = step.activities[index] ?? null;
  const isLast = index >= step.activities.length - 1;
  return /* @__PURE__ */ jsxDEV("div", { className: "waypoint-focus", "data-region": "waypoint-focus", children: [
    /* @__PURE__ */ jsxDEV("header", { className: "waypoint-focus-header", children: [
      /* @__PURE__ */ jsxDEV("a", { className: "waypoint-secondary-button", href: backurl, "data-action": "waypoint-focus-back", children: [
        /* @__PURE__ */ jsxDEV(Icon, { name: "arrow-left" }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
          lineNumber: 66,
          columnNumber: 21
        }, this),
        t("ui:focusback")
      ] }, void 0, true, {
        fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
        lineNumber: 65,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "waypoint-focus-title", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "waypoint-kicker", children: t("ui:stepof", step.number) }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
          lineNumber: 70,
          columnNumber: 21
        }, this),
        /* @__PURE__ */ jsxDEV("h2", { className: "waypoint-section-title", children: step.name }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
          lineNumber: 71,
          columnNumber: 21
        }, this),
        /* @__PURE__ */ jsxDEV("ol", { className: "waypoint-segments", "aria-label": t(
          "ui:stepcompletion",
          { name: step.name, percentage: step.percentage }
        ), children: step.activities.map((item, position) => /* @__PURE__ */ jsxDEV(
          "li",
          {
            className: `waypoint-segment waypoint-segment-${item.completion}${position === index ? " waypoint-segment-selected" : ""}`
          },
          item.id,
          false,
          {
            fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
            lineNumber: 75,
            columnNumber: 29
          },
          this
        )) }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
          lineNumber: 72,
          columnNumber: 21
        }, this)
      ] }, void 0, true, {
        fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
        lineNumber: 69,
        columnNumber: 17
      }, this)
    ] }, void 0, true, {
      fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
      lineNumber: 64,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "waypoint-focus-body", children: [
      /* @__PURE__ */ jsxDEV("nav", { className: "waypoint-focus-outline", "aria-label": step.name, children: /* @__PURE__ */ jsxDEV(ActivityList, { activities: step.activities, onSelect: setIndex, selected: index }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
        lineNumber: 86,
        columnNumber: 21
      }, this) }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
        lineNumber: 85,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("main", { className: "waypoint-focus-main", children: activity ? /* @__PURE__ */ jsxDEV("article", { className: "waypoint-focus-card", "data-region": "waypoint-focus-activity", "aria-live": "polite", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "waypoint-chip", children: activity.modfullname }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
          lineNumber: 91,
          columnNumber: 29
        }, this),
        /* @__PURE__ */ jsxDEV("h3", { className: "waypoint-focus-activity-name", children: activity.name }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
          lineNumber: 92,
          columnNumber: 29
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "waypoint-focus-state", children: [
          activity.completion === "complete" && t("ui:completed"),
          activity.completion === "incomplete" && t("ui:todo"),
          activity.completion === "failed" && t("ui:failed"),
          !activity.available && ` ${t("ui:availabilitynote")}`
        ] }, void 0, true, {
          fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
          lineNumber: 93,
          columnNumber: 29
        }, this),
        activity.url && /* @__PURE__ */ jsxDEV("a", { className: "waypoint-primary-button", href: activity.url, "data-action": "waypoint-open-activity", children: [
          t("ui:openactivity"),
          /* @__PURE__ */ jsxDEV(Icon, { name: "arrow-right" }, void 0, false, {
            fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
            lineNumber: 102,
            columnNumber: 37
          }, this)
        ] }, void 0, true, {
          fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
          lineNumber: 100,
          columnNumber: 33
        }, this)
      ] }, void 0, true, {
        fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
        lineNumber: 90,
        columnNumber: 25
      }, this) : /* @__PURE__ */ jsxDEV("p", { className: "waypoint-empty", children: t("ui:noactivities") }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
        lineNumber: 107,
        columnNumber: 25
      }, this) }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
        lineNumber: 88,
        columnNumber: 17
      }, this)
    ] }, void 0, true, {
      fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
      lineNumber: 84,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("footer", { className: "waypoint-focus-footer", children: [
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          type: "button",
          className: "waypoint-secondary-button",
          onClick: () => setIndex(Math.max(0, index - 1)),
          disabled: index === 0,
          "data-action": "waypoint-focus-previous",
          children: [
            /* @__PURE__ */ jsxDEV(Icon, { name: "arrow-left" }, void 0, false, {
              fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
              lineNumber: 119,
              columnNumber: 21
            }, this),
            t("ui:focusprevious")
          ]
        },
        void 0,
        true,
        {
          fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
          lineNumber: 112,
          columnNumber: 17
        },
        this
      ),
      isLast && nextStep && nextStep.status !== "locked" ? /* @__PURE__ */ jsxDEV("a", { className: "waypoint-primary-button", href: nextStep.focusurl, "data-action": "waypoint-focus-nextstep", children: [
        t("ui:openstep", nextStep.name),
        /* @__PURE__ */ jsxDEV(Icon, { name: "arrow-right" }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
          lineNumber: 125,
          columnNumber: 25
        }, this)
      ] }, void 0, true, {
        fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
        lineNumber: 123,
        columnNumber: 21
      }, this) : /* @__PURE__ */ jsxDEV(
        "button",
        {
          type: "button",
          className: "waypoint-primary-button",
          onClick: () => setIndex(Math.min(step.activities.length - 1, index + 1)),
          disabled: isLast,
          "data-action": "waypoint-focus-next",
          children: [
            t("ui:focusnext"),
            /* @__PURE__ */ jsxDEV(Icon, { name: "arrow-right" }, void 0, false, {
              fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
              lineNumber: 136,
              columnNumber: 25
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
          lineNumber: 128,
          columnNumber: 21
        },
        this
      )
    ] }, void 0, true, {
      fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
      lineNumber: 111,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
    lineNumber: 63,
    columnNumber: 9
  }, this);
}
__name(FocusView, "FocusView");
export {
  FocusView as default,
  initialIndex
};
//# sourceMappingURL=FocusView.dev.js.map
