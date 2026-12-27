var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * Manual completion of the activities.
 *
 * @module     format_waypoint/common/completion
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { fetchOne } from "@moodle/lms/core/ajax";
async function toggleCompletion(cmid, completed) {
  await fetchOne({
    methodname: "core_completion_update_activity_completion_status_manually",
    args: { cmid, completed }
  });
  window.location.reload();
}
__name(toggleCompletion, "toggleCompletion");
export {
  toggleCompletion
};
//# sourceMappingURL=completion.dev.js.map
