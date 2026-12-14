import{jsx as r}from"react/jsx-runtime";/**
 * Course banner.
 *
 * @module     format_waypoint/components/Banner
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function e({branding:n}){return!n.bannerurl||n.bannerheight==="none"?null:r("div",{className:`waypoint-banner waypoint-banner-${n.bannerheight}`,style:{backgroundImage:`url("${n.bannerurl}")`,backgroundPosition:n.bannerposition},"aria-hidden":"true","data-region":"waypoint-banner"})}export{e as default};
