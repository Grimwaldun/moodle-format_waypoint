import{useStrings as p}from"../common/strings";import n from"./Icon";import{jsx as t,jsxs as e}from"react/jsx-runtime";/**
 * Progress of the learners, for the users who can follow it.
 *
 * @module     format_waypoint/components/TeacherInsights
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function d({students:o,steps:a}){const s=p(),r=a.filter(i=>i.dropoff);return e("section",{className:"waypoint-panel waypoint-insights","aria-labelledby":"waypoint-insights-title","data-region":"waypoint-insights",children:[t("h3",{id:"waypoint-insights-title",className:"waypoint-kicker",children:s("ui:teacherinsights")}),e("p",{className:"waypoint-insights-students",children:[t(n,{name:"users"})," ",s("ui:studentsenrolled",o)]}),r.map(i=>e("div",{className:"waypoint-alert",role:"status","data-region":"waypoint-dropoff",children:[t(n,{name:"alert"}),e("div",{children:[t("strong",{children:s("ui:dropoff")}),t("span",{children:s("ui:dropoffdesc",i.name)})]})]},i.id))]})}export{d as default};
