import{fetchOne as e}from"@moodle/lms/core/ajax";/**
 * Manual completion of the activities.
 *
 * @module     format_waypoint/common/completion
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */async function n(o,t){await e({methodname:"core_completion_update_activity_completion_status_manually",args:{cmid:o,completed:t}}),window.location.reload()}export{n as toggleCompletion};
