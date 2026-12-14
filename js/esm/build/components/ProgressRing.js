import{jsx as s,jsxs as r}from"react/jsx-runtime";/**
 * Circular progress indicator.
 *
 * @module     format_waypoint/components/ProgressRing
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function p({percentage:i,label:c,caption:l,size:a=152}){const e=(a-14)/2,t=2*Math.PI*e,o=Math.max(0,Math.min(100,i)),n=a/2;return r("div",{className:"waypoint-ring",role:"img","aria-label":c,children:[r("svg",{width:a,height:a,viewBox:`0 0 ${a} ${a}`,"aria-hidden":"true",focusable:"false",children:[s("circle",{className:"waypoint-ring-track",cx:n,cy:n,r:e,strokeWidth:14,fill:"none"}),s("circle",{className:"waypoint-ring-value",cx:n,cy:n,r:e,strokeWidth:14,fill:"none",strokeLinecap:"round",strokeDasharray:`${t*o/100} ${t}`,transform:`rotate(-90 ${n} ${n})`})]}),r("span",{className:"waypoint-ring-text",children:[r("span",{className:"waypoint-ring-value-text",children:[o,"\xA0%"]}),s("span",{className:"waypoint-ring-caption",children:l})]})]})}export{p as default};
