import{useStrings as o}from"../common/strings";import{jsx as i,jsxs as l}from"react/jsx-runtime";/**
 * Moodle badges of the course.
 *
 * @module     format_waypoint/components/BadgesPanel
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function d(a,n,s){return n?s("ui:badgeawarded",a.issuedcount):a.issued&&a.dateissued?s("ui:badgeearnedon",a.dateissued):s(a.issued?"ui:badgeearned":"ui:badgelocked")}function r({badges:a,badgesurl:n,showCounts:s=!1}){const t=o();return a.length===0?null:l("section",{className:"waypoint-panel waypoint-badges","aria-labelledby":"waypoint-badges-title","data-region":"waypoint-badges",children:[i("h3",{id:"waypoint-badges-title",className:"waypoint-kicker",children:t("ui:badges")}),i("ul",{className:"waypoint-badge-list",children:a.map(e=>i("li",{className:`waypoint-badge${e.issued||s?"":" waypoint-badge-locked"}`,"data-region":"waypoint-badge","data-badgeid":e.id,children:l("a",{href:e.url,className:"waypoint-badge-link",title:e.description,children:[i("img",{src:e.imageurl,alt:"",width:56,height:56,className:"waypoint-badge-image"}),i("span",{className:"waypoint-badge-name",children:e.name}),i("span",{className:"waypoint-badge-state",children:d(e,s,t)})]})},e.id))}),n&&i("a",{className:"waypoint-link",href:n,children:t("ui:badgesall")})]})}export{r as default};
