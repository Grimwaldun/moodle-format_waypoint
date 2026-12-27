import{useState as l}from"react";import{toggleCompletion as p}from"../common/completion";import{useStrings as c}from"../common/strings";import u from"./Icon";import{jsx as s,jsxs as e}from"react/jsx-runtime";/**
 * Button to tick an activity whose completion is manual.
 *
 * @module     format_waypoint/components/CompletionButton
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function d({activity:o}){const n=c(),[m,a]=l(!1),[r,i]=l(!1);if(!o.manual)return null;const t=o.completion==="complete";return e("div",{className:"waypoint-completion",children:[e("button",{type:"button",className:"waypoint-secondary-button",onClick:async()=>{a(!0),i(!1);try{await p(o.id,!t)}catch{i(!0),a(!1)}},disabled:m,"data-action":"waypoint-toggle-completion",children:[!t&&s(u,{name:"check",size:16}),n(t?"ui:marktodo":"ui:markdone"),e("span",{className:"visually-hidden",children:[" ",o.name]})]}),r&&s("span",{className:"waypoint-completion-error",role:"alert",children:n("ui:completionerror")})]})}export{d as default};
