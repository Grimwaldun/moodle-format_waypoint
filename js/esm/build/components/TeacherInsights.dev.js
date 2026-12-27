var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * Progress of the learners, for the users who can follow it.
 *
 * @module     format_waypoint/components/TeacherInsights
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useStrings } from "../common/strings";
import Icon from "./Icon";
function TeacherInsights({ students, steps }) {
  const t = useStrings();
  const dropoffs = steps.filter((step) => step.dropoff);
  return /* @__PURE__ */ jsxDEV(
    "section",
    {
      className: "waypoint-panel waypoint-insights",
      "aria-labelledby": "waypoint-insights-title",
      "data-region": "waypoint-insights",
      children: [
        /* @__PURE__ */ jsxDEV("h2", { id: "waypoint-insights-title", className: "waypoint-kicker", children: t("ui:teacherinsights") }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/TeacherInsights.tsx",
          lineNumber: 43,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "waypoint-insights-students", children: [
          /* @__PURE__ */ jsxDEV(Icon, { name: "users" }, void 0, false, {
            fileName: "public/course/format/waypoint/js/esm/src/components/TeacherInsights.tsx",
            lineNumber: 45,
            columnNumber: 17
          }, this),
          " ",
          students === 1 ? t("ui:studentsenrolledone") : t("ui:studentsenrolled", students)
        ] }, void 0, true, {
          fileName: "public/course/format/waypoint/js/esm/src/components/TeacherInsights.tsx",
          lineNumber: 44,
          columnNumber: 13
        }, this),
        dropoffs.map((step) => /* @__PURE__ */ jsxDEV("div", { className: "waypoint-alert", "data-region": "waypoint-dropoff", children: [
          /* @__PURE__ */ jsxDEV(Icon, { name: "alert" }, void 0, false, {
            fileName: "public/course/format/waypoint/js/esm/src/components/TeacherInsights.tsx",
            lineNumber: 49,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("strong", { children: t("ui:dropoff") }, void 0, false, {
              fileName: "public/course/format/waypoint/js/esm/src/components/TeacherInsights.tsx",
              lineNumber: 51,
              columnNumber: 25
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: t("ui:dropoffdesc", step.name) }, void 0, false, {
              fileName: "public/course/format/waypoint/js/esm/src/components/TeacherInsights.tsx",
              lineNumber: 52,
              columnNumber: 25
            }, this)
          ] }, void 0, true, {
            fileName: "public/course/format/waypoint/js/esm/src/components/TeacherInsights.tsx",
            lineNumber: 50,
            columnNumber: 21
          }, this)
        ] }, step.id, true, {
          fileName: "public/course/format/waypoint/js/esm/src/components/TeacherInsights.tsx",
          lineNumber: 48,
          columnNumber: 17
        }, this))
      ]
    },
    void 0,
    true,
    {
      fileName: "public/course/format/waypoint/js/esm/src/components/TeacherInsights.tsx",
      lineNumber: 41,
      columnNumber: 9
    },
    this
  );
}
__name(TeacherInsights, "TeacherInsights");
export {
  TeacherInsights as default
};
//# sourceMappingURL=TeacherInsights.dev.js.map
