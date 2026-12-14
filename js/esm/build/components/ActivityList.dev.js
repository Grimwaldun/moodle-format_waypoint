var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * Activity list of a step.
 *
 * @module     format_waypoint/components/ActivityList
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useStrings } from "../common/strings";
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
function ActivityList({ activities, onSelect, selected }) {
  const t = useStrings();
  return /* @__PURE__ */ jsxDEV("ol", { className: "waypoint-activity-list", children: activities.map((activity, index) => {
    const label = completionLabel(activity, t);
    const classes = [
      "waypoint-activity",
      `waypoint-activity-${activity.completion}`,
      activity.next ? "waypoint-activity-next" : "",
      selected === index ? "waypoint-activity-selected" : ""
    ].filter(Boolean).join(" ");
    const content = /* @__PURE__ */ jsxDEV(Fragment, { children: [
      /* @__PURE__ */ jsxDEV("span", { className: "waypoint-activity-state", "aria-hidden": "true", children: activity.completion === "complete" && /* @__PURE__ */ jsxDEV(Icon, { name: "check", size: 14 }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
        lineNumber: 74,
        columnNumber: 68
      }, this) }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
        lineNumber: 73,
        columnNumber: 25
      }, this),
      /* @__PURE__ */ jsxDEV("img", { className: "waypoint-activity-icon", src: activity.iconurl, alt: "", width: 20, height: 20 }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
        lineNumber: 76,
        columnNumber: 25
      }, this),
      /* @__PURE__ */ jsxDEV("span", { className: "waypoint-activity-type", children: activity.modfullname }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
        lineNumber: 77,
        columnNumber: 25
      }, this),
      /* @__PURE__ */ jsxDEV("span", { className: "waypoint-activity-name", children: activity.name }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
        lineNumber: 78,
        columnNumber: 25
      }, this),
      label && /* @__PURE__ */ jsxDEV("span", { className: "visually-hidden", children: label }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
        lineNumber: 79,
        columnNumber: 35
      }, this)
    ] }, void 0, true, {
      fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
      lineNumber: 72,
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
          lineNumber: 85,
          columnNumber: 25
        },
        this
      );
    } else if (activity.url) {
      link = /* @__PURE__ */ jsxDEV("a", { className: "waypoint-activity-link", href: activity.url, children: content }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
        lineNumber: 95,
        columnNumber: 28
      }, this);
    } else {
      link = /* @__PURE__ */ jsxDEV("span", { className: "waypoint-activity-link", children: content }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
        lineNumber: 97,
        columnNumber: 28
      }, this);
    }
    return /* @__PURE__ */ jsxDEV("li", { className: classes, "data-region": "waypoint-activity", "data-cmid": activity.id, children: link }, activity.id, false, {
      fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
      lineNumber: 100,
      columnNumber: 21
    }, this);
  }) }, void 0, false, {
    fileName: "public/course/format/waypoint/js/esm/src/components/ActivityList.tsx",
    lineNumber: 62,
    columnNumber: 9
  }, this);
}
__name(ActivityList, "ActivityList");
export {
  ActivityList as default
};
//# sourceMappingURL=ActivityList.dev.js.map
