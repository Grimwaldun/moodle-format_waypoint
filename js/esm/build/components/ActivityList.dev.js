var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * Activity list of a step, grouped by part when the step has subsections.
 *
 * @module     format_waypoint/components/ActivityList
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useId, useState } from "react";
import { groupActivities } from "../common/parts";
import { useStrings } from "../common/strings";
import CompletionButton from "./CompletionButton";
import FormattedContent from "./FormattedContent";
import Icon from "./Icon";
function completionLabel(activity, t) {
  switch (activity.completion) {
    case "complete":
      return t("ui:completed");
    case "failed":
      return t("ui:failed");
    case "incomplete":
      return t("ui:todo");
    default:
      return "";
  }
}
__name(completionLabel, "completionLabel");
function Items({ items, onSelect, selected, id }) {
  const t = useStrings();
  return /* @__PURE__ */ jsxDEV("ol", { className: "waypoint-activity-list", id, children: items.map(({ activity, index }) => {
    const label = completionLabel(activity, t);
    const classes = [
      "waypoint-activity",
      `waypoint-activity-${activity.completion}`,
      activity.next ? "waypoint-activity-next" : "",
      selected === index ? "waypoint-activity-selected" : ""
    ].filter(Boolean).join(" ");
    const classNames = activity.url ? classes : `${classes} waypoint-activity-text`;
    if (!onSelect && !activity.url && activity.content) {
      return /* @__PURE__ */ jsxDEV("li", { className: classNames, "data-region": "waypoint-activity", "data-cmid": activity.id, children: [
        /* @__PURE__ */ jsxDEV(FormattedContent, { html: activity.content }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
          lineNumber: 96,
          columnNumber: 29
        }, this),
        /* @__PURE__ */ jsxDEV(CompletionButton, { activity }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
          lineNumber: 97,
          columnNumber: 29
        }, this)
      ] }, activity.id, true, {
        fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
        lineNumber: 95,
        columnNumber: 25
      }, this);
    }
    const content = /* @__PURE__ */ jsxDEV(Fragment, { children: [
      /* @__PURE__ */ jsxDEV("span", { className: "waypoint-activity-state", "aria-hidden": "true", children: activity.completion === "complete" && /* @__PURE__ */ jsxDEV(Icon, { name: "check", size: 14 }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
        lineNumber: 104,
        columnNumber: 68
      }, this) }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
        lineNumber: 103,
        columnNumber: 25
      }, this),
      /* @__PURE__ */ jsxDEV("img", { className: "waypoint-activity-icon", src: activity.iconurl, alt: "", width: 20, height: 20 }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
        lineNumber: 106,
        columnNumber: 25
      }, this),
      /* @__PURE__ */ jsxDEV("span", { className: "waypoint-activity-type", children: activity.modfullname }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
        lineNumber: 107,
        columnNumber: 25
      }, this),
      /* @__PURE__ */ jsxDEV("span", { className: "waypoint-activity-name", children: activity.name }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
        lineNumber: 108,
        columnNumber: 25
      }, this),
      label && /* @__PURE__ */ jsxDEV("span", { className: "visually-hidden", children: label }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
        lineNumber: 109,
        columnNumber: 35
      }, this)
    ] }, void 0, true, {
      fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
      lineNumber: 102,
      columnNumber: 21
    }, this);
    let link;
    if (onSelect) {
      link = /* @__PURE__ */ jsxDEV(
        "button",
        {
          type: "button",
          className: "waypoint-activity-link",
          onClick: () => onSelect(index),
          "aria-current": selected === index ? "true" : void 0,
          children: content
        },
        void 0,
        false,
        {
          fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
          lineNumber: 115,
          columnNumber: 25
        },
        this
      );
    } else if (activity.url) {
      link = /* @__PURE__ */ jsxDEV("a", { className: "waypoint-activity-link", href: activity.url, children: content }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
        lineNumber: 125,
        columnNumber: 28
      }, this);
    } else {
      link = /* @__PURE__ */ jsxDEV("span", { className: "waypoint-activity-link", children: content }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
        lineNumber: 127,
        columnNumber: 28
      }, this);
    }
    return /* @__PURE__ */ jsxDEV("li", { className: classNames, "data-region": "waypoint-activity", "data-cmid": activity.id, children: [
      link,
      !onSelect && activity.content && /* @__PURE__ */ jsxDEV(FormattedContent, { html: activity.content }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
        lineNumber: 132,
        columnNumber: 59
      }, this),
      !onSelect && activity.availability && /* @__PURE__ */ jsxDEV("p", { className: "waypoint-activity-availability", children: activity.availability }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
        lineNumber: 134,
        columnNumber: 29
      }, this)
    ] }, activity.id, true, {
      fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
      lineNumber: 130,
      columnNumber: 21
    }, this);
  }) }, void 0, false, {
    fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
    lineNumber: 82,
    columnNumber: 9
  }, this);
}
__name(Items, "Items");
function PartGroup({ group, showStats, forceOpen, onSelect, selected }) {
  const t = useStrings();
  const listId = useId();
  const { part, items } = group;
  const locked = part.status === "locked";
  const holdsFocus = items.some(({ activity, index }) => activity.next || index === selected);
  const [open, setOpen] = useState(part.status === "current" || holdsFocus);
  const expanded = !locked && (open || forceOpen);
  const header = /* @__PURE__ */ jsxDEV(Fragment, { children: [
    !forceOpen && locked && /* @__PURE__ */ jsxDEV(Icon, { name: "lock", size: 16 }, void 0, false, {
      fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
      lineNumber: 165,
      columnNumber: 38
    }, this),
    !forceOpen && !locked && /* @__PURE__ */ jsxDEV(Icon, { name: expanded ? "chevron-down" : "chevron-right", size: 16 }, void 0, false, {
      fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
      lineNumber: 166,
      columnNumber: 39
    }, this),
    /* @__PURE__ */ jsxDEV("span", { className: "waypoint-part-name", children: part.name }, void 0, false, {
      fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
      lineNumber: 167,
      columnNumber: 13
    }, this),
    showStats && part.completionrate !== null && /* @__PURE__ */ jsxDEV("span", { className: "waypoint-part-rate", children: t("ui:partcompletionrate", part.completionrate) }, void 0, false, {
      fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
      lineNumber: 169,
      columnNumber: 17
    }, this),
    !locked && part.total > 0 && /* @__PURE__ */ jsxDEV("span", { className: "waypoint-part-progress", children: [
      part.completed,
      "/",
      part.total
    ] }, void 0, true, {
      fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
      lineNumber: 172,
      columnNumber: 17
    }, this),
    part.status === "done" && /* @__PURE__ */ jsxDEV("span", { className: "waypoint-part-check", children: /* @__PURE__ */ jsxDEV(Icon, { name: "check", size: 14 }, void 0, false, {
      fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
      lineNumber: 174,
      columnNumber: 78
    }, this) }, void 0, false, {
      fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
      lineNumber: 174,
      columnNumber: 40
    }, this)
  ] }, void 0, true, {
    fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
    lineNumber: 164,
    columnNumber: 9
  }, this);
  return /* @__PURE__ */ jsxDEV(
    "div",
    {
      className: `waypoint-part waypoint-part-${part.status}`,
      "data-region": "waypoint-part",
      "data-partid": part.id,
      "data-status": part.status,
      children: [
        locked || forceOpen ? /* @__PURE__ */ jsxDEV("div", { className: "waypoint-part-header", children: header }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
          lineNumber: 186,
          columnNumber: 17
        }, this) : /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            className: "waypoint-part-header",
            "aria-expanded": expanded,
            "aria-controls": listId,
            onClick: () => setOpen(!expanded),
            children: header
          },
          void 0,
          false,
          {
            fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
            lineNumber: 188,
            columnNumber: 17
          },
          this
        ),
        locked && part.availability && /* @__PURE__ */ jsxDEV("p", { className: "waypoint-part-availability", children: part.availability }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
          lineNumber: 198,
          columnNumber: 45
        }, this),
        expanded && /* @__PURE__ */ jsxDEV(Items, { items, onSelect, selected, id: listId }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
          lineNumber: 199,
          columnNumber: 26
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
      lineNumber: 179,
      columnNumber: 9
    },
    this
  );
}
__name(PartGroup, "PartGroup");
function ActivityList({
  activities,
  parts = [],
  display = "merged",
  showStats = false,
  onlyPart = null,
  onSelect,
  selected
}) {
  const groups = groupActivities(activities, parts, display).filter((group) => onlyPart === null || group.part?.id === onlyPart);
  if (groups.length === 1 && groups[0].part === null) {
    return /* @__PURE__ */ jsxDEV(Items, { items: groups[0].items, onSelect, selected }, void 0, false, {
      fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
      lineNumber: 214,
      columnNumber: 16
    }, this);
  }
  return /* @__PURE__ */ jsxDEV("div", { className: "waypoint-groups", children: groups.map((group) => group.part ? /* @__PURE__ */ jsxDEV(
    PartGroup,
    {
      group,
      showStats,
      forceOpen: onlyPart !== null,
      onSelect,
      selected
    },
    group.part.id,
    false,
    {
      fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
      lineNumber: 220,
      columnNumber: 21
    },
    this
  ) : /* @__PURE__ */ jsxDEV(Items, { items: group.items, onSelect, selected }, `direct-${group.items[0]?.index}`, false, {
    fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
    lineNumber: 229,
    columnNumber: 19
  }, this)) }, void 0, false, {
    fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
    lineNumber: 217,
    columnNumber: 9
  }, this);
}
__name(ActivityList, "ActivityList");
export {
  ActivityList as default
};
//# sourceMappingURL=ActivityList.dev.js.map
