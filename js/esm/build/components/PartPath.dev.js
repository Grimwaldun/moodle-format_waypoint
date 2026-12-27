var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * Small path made of the parts of a step, used when the subsections are displayed as a small path.
 *
 * @module     format_waypoint/components/PartPath
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useStrings } from "../common/strings";
import { connectorState } from "./StepCard";
import Icon from "./Icon";
function PartPath({ parts, selected, onSelect, showStats = false }) {
  const t = useStrings();
  return /* @__PURE__ */ jsxDEV("ol", { className: "waypoint-partpath", "aria-label": t("ui:partslabel"), "data-region": "waypoint-partpath", children: parts.map((part, index) => {
    const previous = index > 0 ? parts[index - 1].status : null;
    const next = index < parts.length - 1 ? parts[index + 1].status : null;
    const locked = part.status === "locked";
    const label = /* @__PURE__ */ jsxDEV(Fragment, { children: [
      /* @__PURE__ */ jsxDEV("span", { className: "waypoint-partpath-name", children: part.name }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/PartPath.tsx",
        lineNumber: 50,
        columnNumber: 25
      }, this),
      /* @__PURE__ */ jsxDEV("span", { className: "waypoint-partpath-meta", children: [
        locked ? t("ui:statuslocked") : `${part.completed}/${part.total}`,
        showStats && part.completionrate !== null ? ` \xB7 ${t("ui:partcompletionrate", part.completionrate)}` : ""
      ] }, void 0, true, {
        fileName: "public/course/format/waypoint/js/esm/src/components/PartPath.tsx",
        lineNumber: 51,
        columnNumber: 25
      }, this)
    ] }, void 0, true, {
      fileName: "public/course/format/waypoint/js/esm/src/components/PartPath.tsx",
      lineNumber: 49,
      columnNumber: 21
    }, this);
    return /* @__PURE__ */ jsxDEV(
      "li",
      {
        className: `waypoint-partpath-item waypoint-step-${part.status}${selected === part.id ? " waypoint-partpath-selected" : ""}`,
        "data-partid": part.id,
        "data-status": part.status,
        children: [
          /* @__PURE__ */ jsxDEV("div", { className: "waypoint-step-track", "aria-hidden": "true", children: [
            /* @__PURE__ */ jsxDEV("span", { className: `waypoint-connector waypoint-connector-${connectorState(previous, part.status)}` }, void 0, false, {
              fileName: "public/course/format/waypoint/js/esm/src/components/PartPath.tsx",
              lineNumber: 67,
              columnNumber: 29
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "waypoint-node waypoint-node-small", children: [
              part.status === "done" && /* @__PURE__ */ jsxDEV(Icon, { name: "check", size: 14 }, void 0, false, {
                fileName: "public/course/format/waypoint/js/esm/src/components/PartPath.tsx",
                lineNumber: 69,
                columnNumber: 60
              }, this),
              locked && /* @__PURE__ */ jsxDEV(Icon, { name: "lock", size: 12 }, void 0, false, {
                fileName: "public/course/format/waypoint/js/esm/src/components/PartPath.tsx",
                lineNumber: 70,
                columnNumber: 44
              }, this),
              !locked && part.status !== "done" && /* @__PURE__ */ jsxDEV("span", { children: index + 1 }, void 0, false, {
                fileName: "public/course/format/waypoint/js/esm/src/components/PartPath.tsx",
                lineNumber: 71,
                columnNumber: 71
              }, this)
            ] }, void 0, true, {
              fileName: "public/course/format/waypoint/js/esm/src/components/PartPath.tsx",
              lineNumber: 68,
              columnNumber: 29
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: `waypoint-connector waypoint-connector-${connectorState(part.status, next)}` }, void 0, false, {
              fileName: "public/course/format/waypoint/js/esm/src/components/PartPath.tsx",
              lineNumber: 73,
              columnNumber: 29
            }, this)
          ] }, void 0, true, {
            fileName: "public/course/format/waypoint/js/esm/src/components/PartPath.tsx",
            lineNumber: 66,
            columnNumber: 25
          }, this),
          locked ? /* @__PURE__ */ jsxDEV("div", { className: "waypoint-partpath-label", children: [
            label,
            part.availability && /* @__PURE__ */ jsxDEV("span", { className: "waypoint-partpath-lock", children: part.availability }, void 0, false, {
              fileName: "public/course/format/waypoint/js/esm/src/components/PartPath.tsx",
              lineNumber: 78,
              columnNumber: 55
            }, this)
          ] }, void 0, true, {
            fileName: "public/course/format/waypoint/js/esm/src/components/PartPath.tsx",
            lineNumber: 76,
            columnNumber: 29
          }, this) : /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "button",
              className: "waypoint-partpath-label",
              "aria-pressed": selected === part.id,
              onClick: () => onSelect(part.id),
              children: label
            },
            void 0,
            false,
            {
              fileName: "public/course/format/waypoint/js/esm/src/components/PartPath.tsx",
              lineNumber: 81,
              columnNumber: 29
            },
            this
          )
        ]
      },
      part.id,
      true,
      {
        fileName: "public/course/format/waypoint/js/esm/src/components/PartPath.tsx",
        lineNumber: 59,
        columnNumber: 21
      },
      this
    );
  }) }, void 0, false, {
    fileName: "public/course/format/waypoint/js/esm/src/components/PartPath.tsx",
    lineNumber: 43,
    columnNumber: 9
  }, this);
}
__name(PartPath, "PartPath");
export {
  PartPath as default
};
//# sourceMappingURL=PartPath.dev.js.map
