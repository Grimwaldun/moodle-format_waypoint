var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * Text written by the teachers, already formatted and cleaned by the server.
 *
 * @module     format_waypoint/components/FormattedContent
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useEffect, useRef } from "react";
import { requireAsync } from "@moodle/lms/core/amd";
function FormattedContent({ html }) {
  const ref = useRef(null);
  useEffect(() => {
    requireAsync("core_filters/events").then((events) => {
      if (ref.current) {
        events.notifyFilterContentUpdated([ref.current]);
      }
      return;
    }).catch(() => {
    });
  }, [html]);
  return /* @__PURE__ */ jsxDEV("div", { ref, className: "waypoint-content", dangerouslySetInnerHTML: { __html: html } }, void 0, false, {
    fileName: "public/course/format/waypoint/js/esm/src/components/FormattedContent.tsx",
    lineNumber: 55,
    columnNumber: 12
  }, this);
}
__name(FormattedContent, "FormattedContent");
export {
  FormattedContent as default
};
//# sourceMappingURL=FormattedContent.dev.js.map
