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
import { showsParts } from "../common/parts";
import ActivityList from "./ActivityList";
import CompletionButton from "./CompletionButton";
import FormattedContent from "./FormattedContent";
import Icon from "./Icon";
import PartPath from "./PartPath";
function initialIndex(activities, partid = 0) {
  const inpart = activities.filter((activity) => activity.partid === partid);
  if (partid && inpart.length > 0) {
    return activities.indexOf(inpart[initialIndex(inpart)]);
  }
  const next = activities.findIndex((activity) => activity.next);
  if (next >= 0) {
    return next;
  }
  const incomplete = activities.findIndex((activity) => activity.tracked && activity.completion !== "complete");
  return incomplete >= 0 ? incomplete : 0;
}
__name(initialIndex, "initialIndex");
function FocusView({
  step,
  partid = 0,
  nextStep,
  backurl,
  display = "merged",
  showStats = false
}) {
  const t = useStrings();
  const [index, setIndex] = useState(() => initialIndex(step.activities, partid));
  const activity = step.activities[index] ?? null;
  const isLast = index >= step.activities.length - 1;
  const smallpath = display === "steps" && showsParts(step, display);
  const openPart = /* @__PURE__ */ __name((id) => {
    const first = step.activities.findIndex((item) => item.partid === id);
    if (first >= 0) {
      setIndex(first);
    }
  }, "openPart");
  return /* @__PURE__ */ jsxDEV("div", { className: "waypoint-focus", "data-region": "waypoint-focus", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "waypoint-focus-header", children: [
      /* @__PURE__ */ jsxDEV("a", { className: "waypoint-secondary-button", href: backurl, "data-action": "waypoint-focus-back", children: [
        /* @__PURE__ */ jsxDEV(Icon, { name: "arrow-left" }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
          lineNumber: 89,
          columnNumber: 21
        }, this),
        t("ui:focusback")
      ] }, void 0, true, {
        fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
        lineNumber: 88,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "waypoint-focus-title", children: [
        step.number > 0 && /* @__PURE__ */ jsxDEV("span", { className: "waypoint-kicker", children: t("ui:stepof", step.number) }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
          lineNumber: 93,
          columnNumber: 41
        }, this),
        /* @__PURE__ */ jsxDEV("h2", { className: "waypoint-section-title", children: step.name }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
          lineNumber: 94,
          columnNumber: 21
        }, this),
        smallpath ? /* @__PURE__ */ jsxDEV(
          PartPath,
          {
            parts: step.parts,
            selected: activity?.partid ?? 0,
            onSelect: openPart,
            showStats
          },
          void 0,
          false,
          {
            fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
            lineNumber: 96,
            columnNumber: 25
          },
          this
        ) : /* @__PURE__ */ jsxDEV("ol", { className: "waypoint-segments", "aria-label": t(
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
            lineNumber: 102,
            columnNumber: 33
          },
          this
        )) }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
          lineNumber: 99,
          columnNumber: 25
        }, this)
      ] }, void 0, true, {
        fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
        lineNumber: 92,
        columnNumber: 17
      }, this)
    ] }, void 0, true, {
      fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
      lineNumber: 87,
      columnNumber: 13
    }, this),
    step.summary && /* @__PURE__ */ jsxDEV("div", { className: "waypoint-focus-summary", children: /* @__PURE__ */ jsxDEV(FormattedContent, { html: step.summary }, void 0, false, {
      fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
      lineNumber: 112,
      columnNumber: 70
    }, this) }, void 0, false, {
      fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
      lineNumber: 112,
      columnNumber: 30
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "waypoint-focus-body", children: [
      /* @__PURE__ */ jsxDEV("nav", { className: "waypoint-focus-outline", "aria-label": step.name, children: /* @__PURE__ */ jsxDEV(
        ActivityList,
        {
          activities: step.activities,
          parts: step.parts,
          display,
          showStats,
          onSelect: setIndex,
          selected: index
        },
        void 0,
        false,
        {
          fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
          lineNumber: 115,
          columnNumber: 21
        },
        this
      ) }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
        lineNumber: 114,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "waypoint-focus-main", children: activity ? /* @__PURE__ */ jsxDEV("article", { className: "waypoint-focus-card", "data-region": "waypoint-focus-activity", "aria-live": "polite", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "waypoint-chip", children: activity.modfullname }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
          lineNumber: 121,
          columnNumber: 29
        }, this),
        /* @__PURE__ */ jsxDEV("h3", { className: activity.url || !activity.content ? "waypoint-focus-activity-name" : "visually-hidden", children: activity.name }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
          lineNumber: 123,
          columnNumber: 29
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "waypoint-focus-state", children: [
          activity.completion === "complete" && t("ui:completed"),
          activity.completion === "incomplete" && t("ui:todo"),
          activity.completion === "failed" && t("ui:failed"),
          !activity.available && ` ${activity.availability || t("ui:availabilitynote")}`
        ] }, void 0, true, {
          fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
          lineNumber: 126,
          columnNumber: 29
        }, this),
        activity.content && /* @__PURE__ */ jsxDEV(FormattedContent, { html: activity.content }, activity.id, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
          lineNumber: 132,
          columnNumber: 50
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "waypoint-focus-actions", children: [
          activity.url && /* @__PURE__ */ jsxDEV(
            "a",
            {
              className: "waypoint-primary-button",
              href: activity.url,
              "data-action": "waypoint-open-activity",
              children: [
                t("ui:openactivity"),
                /* @__PURE__ */ jsxDEV(Icon, { name: "arrow-right" }, void 0, false, {
                  fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
                  lineNumber: 138,
                  columnNumber: 41
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
              lineNumber: 135,
              columnNumber: 37
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(CompletionButton, { activity }, activity.id, false, {
            fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
            lineNumber: 141,
            columnNumber: 33
          }, this)
        ] }, void 0, true, {
          fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
          lineNumber: 133,
          columnNumber: 29
        }, this)
      ] }, void 0, true, {
        fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
        lineNumber: 120,
        columnNumber: 25
      }, this) : /* @__PURE__ */ jsxDEV("p", { className: "waypoint-empty", children: t("ui:noactivities") }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
        lineNumber: 145,
        columnNumber: 25
      }, this) }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
        lineNumber: 118,
        columnNumber: 17
      }, this)
    ] }, void 0, true, {
      fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
      lineNumber: 113,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "waypoint-focus-footer", children: [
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
              lineNumber: 157,
              columnNumber: 21
            }, this),
            t("ui:focusprevious")
          ]
        },
        void 0,
        true,
        {
          fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
          lineNumber: 150,
          columnNumber: 17
        },
        this
      ),
      isLast && nextStep && nextStep.status !== "locked" ? /* @__PURE__ */ jsxDEV("a", { className: "waypoint-primary-button", href: nextStep.focusurl, "data-action": "waypoint-focus-nextstep", children: [
        t("ui:openstep", nextStep.name),
        /* @__PURE__ */ jsxDEV(Icon, { name: "arrow-right" }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
          lineNumber: 163,
          columnNumber: 25
        }, this)
      ] }, void 0, true, {
        fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
        lineNumber: 161,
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
              lineNumber: 174,
              columnNumber: 25
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
          lineNumber: 166,
          columnNumber: 21
        },
        this
      )
    ] }, void 0, true, {
      fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
      lineNumber: 149,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "public/course/format/waypoint/js/esm/src/components/FocusView.tsx",
    lineNumber: 86,
    columnNumber: 9
  }, this);
}
__name(FocusView, "FocusView");
export {
  FocusView as default,
  initialIndex
};
//# sourceMappingURL=FocusView.dev.js.map
