var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * Moodle badges of the course.
 *
 * @module     format_waypoint/components/BadgesPanel
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useStrings } from "../common/strings";
function badgeState(badge, showCounts, t) {
  if (showCounts) {
    return badge.issuedcount === 1 ? t("ui:badgeawardedone") : t("ui:badgeawarded", badge.issuedcount ?? 0);
  }
  if (badge.issued && badge.dateissued) {
    return t("ui:badgeearnedon", badge.dateissued);
  }
  return t(badge.issued ? "ui:badgeearned" : "ui:badgelocked");
}
__name(badgeState, "badgeState");
function BadgesPanel({ badges, badgesurl, showCounts = false }) {
  const t = useStrings();
  if (badges.length === 0) {
    return null;
  }
  return /* @__PURE__ */ jsxDEV(
    "section",
    {
      className: "waypoint-panel waypoint-badges",
      "aria-labelledby": "waypoint-badges-title",
      "data-region": "waypoint-badges",
      children: [
        /* @__PURE__ */ jsxDEV("h2", { id: "waypoint-badges-title", className: "waypoint-kicker", children: t("ui:badges") }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/BadgesPanel.tsx",
          lineNumber: 64,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("ul", { className: "waypoint-badge-list", children: badges.map((badge) => /* @__PURE__ */ jsxDEV(
          "li",
          {
            className: `waypoint-badge${badge.issued || showCounts ? "" : " waypoint-badge-locked"}`,
            "data-region": "waypoint-badge",
            "data-badgeid": badge.id,
            children: /* @__PURE__ */ jsxDEV("a", { href: badge.url, className: "waypoint-badge-link", title: badge.description, children: [
              /* @__PURE__ */ jsxDEV("img", { src: badge.imageurl, alt: "", width: 56, height: 56, className: "waypoint-badge-image" }, void 0, false, {
                fileName: "public/course/format/waypoint/js/esm/src/components/BadgesPanel.tsx",
                lineNumber: 74,
                columnNumber: 29
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "waypoint-badge-name", children: badge.name }, void 0, false, {
                fileName: "public/course/format/waypoint/js/esm/src/components/BadgesPanel.tsx",
                lineNumber: 75,
                columnNumber: 29
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "waypoint-badge-state", children: badgeState(badge, showCounts, t) }, void 0, false, {
                fileName: "public/course/format/waypoint/js/esm/src/components/BadgesPanel.tsx",
                lineNumber: 76,
                columnNumber: 29
              }, this)
            ] }, void 0, true, {
              fileName: "public/course/format/waypoint/js/esm/src/components/BadgesPanel.tsx",
              lineNumber: 73,
              columnNumber: 25
            }, this)
          },
          badge.id,
          false,
          {
            fileName: "public/course/format/waypoint/js/esm/src/components/BadgesPanel.tsx",
            lineNumber: 67,
            columnNumber: 21
          },
          this
        )) }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/BadgesPanel.tsx",
          lineNumber: 65,
          columnNumber: 13
        }, this),
        badgesurl && /* @__PURE__ */ jsxDEV("a", { className: "waypoint-link", href: badgesurl, children: t("ui:badgesall") }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/BadgesPanel.tsx",
          lineNumber: 81,
          columnNumber: 27
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "public/course/format/waypoint/js/esm/src/components/BadgesPanel.tsx",
      lineNumber: 62,
      columnNumber: 9
    },
    this
  );
}
__name(BadgesPanel, "BadgesPanel");
export {
  BadgesPanel as default
};
//# sourceMappingURL=BadgesPanel.dev.js.map
