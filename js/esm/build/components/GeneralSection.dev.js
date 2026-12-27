var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * General section of the course, when it is not a step: welcome text, announcements…
 *
 * @module     format_waypoint/components/GeneralSection
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import ActivityList from "./ActivityList";
import FormattedContent from "./FormattedContent";
function hasText(section) {
  return section.summary !== "" || section.activities.some((activity) => !activity.url && activity.content !== "");
}
__name(hasText, "hasText");
function GeneralSection({ section }) {
  return /* @__PURE__ */ jsxDEV(
    "section",
    {
      className: "waypoint-panel waypoint-general",
      "aria-labelledby": "waypoint-general-title",
      "data-region": "waypoint-general",
      children: [
        /* @__PURE__ */ jsxDEV("h2", { id: "waypoint-general-title", className: "waypoint-kicker", children: section.name }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/GeneralSection.tsx",
          lineNumber: 49,
          columnNumber: 13
        }, this),
        section.summary && /* @__PURE__ */ jsxDEV(FormattedContent, { html: section.summary }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/GeneralSection.tsx",
          lineNumber: 50,
          columnNumber: 33
        }, this),
        section.activities.length > 0 && /* @__PURE__ */ jsxDEV(ActivityList, { activities: section.activities }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/GeneralSection.tsx",
          lineNumber: 51,
          columnNumber: 47
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "public/course/format/waypoint/js/esm/src/components/GeneralSection.tsx",
      lineNumber: 47,
      columnNumber: 9
    },
    this
  );
}
__name(GeneralSection, "GeneralSection");
export {
  GeneralSection as default,
  hasText
};
//# sourceMappingURL=GeneralSection.dev.js.map
