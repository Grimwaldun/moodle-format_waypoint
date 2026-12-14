/**
 * Helpers for the language strings resolved by the server.
 *
 * @module     format_waypoint/common/format
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function i(t,r){return r===void 0?t:typeof r=="object"?t.replace(/\{\$a->(\w+)\}/g,(n,e)=>Object.prototype.hasOwnProperty.call(r,e)?String(r[e]):n):t.split("{$a}").join(String(r))}function o(t){return(r,n)=>i(t[r]??r,n)}export{i as fill,o as translator};
