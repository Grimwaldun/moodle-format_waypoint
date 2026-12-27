import{useEffect as r,useRef as o}from"react";import{requireAsync as i}from"@moodle/lms/core/amd";import{jsx as s}from"react/jsx-runtime";/**
 * Text written by the teachers, already formatted and cleaned by the server.
 *
 * @module     format_waypoint/components/FormattedContent
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function f({html:e}){const t=o(null);return r(()=>{i("core_filters/events").then(n=>{t.current&&n.notifyFilterContentUpdated([t.current])}).catch(()=>{})},[e]),s("div",{ref:t,className:"waypoint-content",dangerouslySetInnerHTML:{__html:e}})}export{f as default};
