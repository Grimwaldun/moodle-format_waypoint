var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * Course banner.
 *
 * @module     format_waypoint/components/Banner
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
function Banner({ branding }) {
  if (!branding.bannerurl || branding.bannerheight === "none") {
    return null;
  }
  return /* @__PURE__ */ jsxDEV(
    "div",
    {
      className: `waypoint-banner waypoint-banner-${branding.bannerheight}`,
      style: { backgroundImage: `url("${branding.bannerurl}")`, backgroundPosition: branding.bannerposition },
      "aria-hidden": "true",
      "data-region": "waypoint-banner"
    },
    void 0,
    false,
    {
      fileName: "public/course/format/waypoint/js/esm/src/components/Banner.tsx",
      lineNumber: 38,
      columnNumber: 9
    },
    this
  );
}
__name(Banner, "Banner");
export {
  Banner as default
};
//# sourceMappingURL=Banner.dev.js.map
