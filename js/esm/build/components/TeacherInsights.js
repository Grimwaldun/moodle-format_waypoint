import{useStrings as p}from"../common/strings";import o from"./Icon";import{jsx as i,jsxs as e}from"react/jsx-runtime";/**
 * Progress of the learners, for the users who can follow it.
 *
 * @module     format_waypoint/components/TeacherInsights
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function d({students:n,steps:a}){const t=p(),r=a.filter(s=>s.dropoff);return e("section",{className:"waypoint-panel waypoint-insights","aria-labelledby":"waypoint-insights-title","data-region":"waypoint-insights",children:[i("h2",{id:"waypoint-insights-title",className:"waypoint-kicker",children:t("ui:teacherinsights")}),e("p",{className:"waypoint-insights-students",children:[i(o,{name:"users"})," ",n===1?t("ui:studentsenrolledone"):t("ui:studentsenrolled",n)]}),r.map(s=>e("div",{className:"waypoint-alert","data-region":"waypoint-dropoff",children:[i(o,{name:"alert"}),e("div",{children:[i("strong",{children:t("ui:dropoff")}),i("span",{children:t("ui:dropoffdesc",s.name)})]})]},s.id))]})}export{d as default};
