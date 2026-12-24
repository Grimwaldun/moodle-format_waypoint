var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * Helpers for the parts of a step, that is its subsections.
 *
 * @module     format_waypoint/common/parts
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
function showsParts(step, display) {
  return display !== "merged" && step.parts.length > 0;
}
__name(showsParts, "showsParts");
function groupActivities(activities, parts, display) {
  const items = activities.map((activity, index) => ({ activity, index }));
  if (display === "merged" || parts.length === 0) {
    return items.length ? [{ part: null, items }] : [];
  }
  const byId = new Map(parts.map((part) => [part.id, part]));
  const groups = [];
  for (const item of items) {
    const part = byId.get(item.activity.partid) ?? null;
    const last = groups[groups.length - 1];
    if (last && last.part === part) {
      last.items.push(item);
    } else {
      groups.push({ part, items: [item] });
    }
  }
  const listed = new Set(groups.map((group) => group.part?.id));
  for (const part of parts) {
    if (!listed.has(part.id)) {
      groups.push({ part, items: [] });
    }
  }
  return groups;
}
__name(groupActivities, "groupActivities");
function segmentsOf(step) {
  const direct = step.activities.filter((activity) => activity.partid === 0 && activity.tracked);
  const segments = [];
  if (direct.length > 0) {
    const completed = direct.filter((activity) => activity.completion === "complete").length;
    segments.push({
      key: "direct",
      part: null,
      completed,
      total: direct.length,
      status: completed === direct.length ? "done" : "available"
    });
  }
  for (const part of step.parts) {
    if (part.total > 0 || part.status === "locked") {
      segments.push({
        key: `part-${part.id}`,
        part,
        completed: part.completed,
        total: Math.max(part.total, part.activitycount, 1),
        status: part.status
      });
    }
  }
  return segments;
}
__name(segmentsOf, "segmentsOf");
function initialPart(parts) {
  const open = parts.find((part) => part.status === "current") ?? parts.find((part) => part.status !== "done" && part.status !== "locked") ?? parts[0];
  return open ? open.id : 0;
}
__name(initialPart, "initialPart");
export {
  groupActivities,
  initialPart,
  segmentsOf,
  showsParts
};
//# sourceMappingURL=parts.dev.js.map
