import{useStrings as n}from"../common/strings";import r from"./ActivityList";import c from"./Icon";import{jsx as t,jsxs as i}from"react/jsx-runtime";/**
 * Detail of the step the user is working on.
 *
 * @module     format_waypoint/components/CurrentStep
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function p({step:e,focusmode:a}){const o=n();return i("section",{className:"waypoint-panel waypoint-current","aria-labelledby":"waypoint-current-title","data-region":"waypoint-current",children:[i("div",{className:"waypoint-section-header",children:[i("div",{children:[t("p",{className:"waypoint-kicker",children:o("ui:currentstep")}),t("h3",{id:"waypoint-current-title",className:"waypoint-section-title",children:e.name})]}),a&&i("a",{className:"waypoint-secondary-button",href:e.focusurl,"data-action":"waypoint-focus",children:[t(c,{name:"focus"}),o("ui:focusmodeopen")]})]}),e.activities.length>0?t(r,{activities:e.activities}):t("p",{className:"waypoint-empty",children:o("ui:noactivities")})]})}export{p as default};
