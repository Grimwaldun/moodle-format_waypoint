import i from"./ActivityList";import n from"./FormattedContent";import{jsx as t,jsxs as r}from"react/jsx-runtime";/**
 * General section of the course, when it is not a step: welcome text, announcements…
 *
 * @module     format_waypoint/components/GeneralSection
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function p(e){return e.summary!==""||e.activities.some(a=>!a.url&&a.content!=="")}function o({section:e}){return r("section",{className:"waypoint-panel waypoint-general","aria-labelledby":"waypoint-general-title","data-region":"waypoint-general",children:[t("h2",{id:"waypoint-general-title",className:"waypoint-kicker",children:e.name}),e.summary&&t(n,{html:e.summary}),e.activities.length>0&&t(i,{activities:e.activities})]})}export{o as default,p as hasText};
