/**
 * Helpers for the parts of a step, that is its subsections.
 *
 * @module     format_waypoint/common/parts
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function l(n,e){return e!=="merged"&&n.parts.length>0}function u(n,e,s){const t=n.map((i,r)=>({activity:i,index:r}));if(s==="merged"||e.length===0)return t.length?[{part:null,items:t}]:[];const a=new Map(e.map(i=>[i.id,i])),o=[];for(const i of t){const r=a.get(i.activity.partid)??null,c=o[o.length-1];c&&c.part===r?c.items.push(i):o.push({part:r,items:[i]})}const p=new Set(o.map(i=>i.part?.id));for(const i of e)p.has(i.id)||o.push({part:i,items:[]});return o}function m(n){const e=n.activities.filter(t=>t.partid===0&&t.tracked),s=[];if(e.length>0){const t=e.filter(a=>a.completion==="complete").length;s.push({key:"direct",part:null,completed:t,total:e.length,status:t===e.length?"done":"available"})}for(const t of n.parts)(t.total>0||t.status==="locked")&&s.push({key:`part-${t.id}`,part:t,completed:t.completed,total:Math.max(t.total,t.activitycount,1),status:t.status});return s}function d(n){const e=n.find(s=>s.status==="current")??n.find(s=>s.status!=="done"&&s.status!=="locked")??n[0];return e?e.id:0}export{u as groupActivities,d as initialPart,m as segmentsOf,l as showsParts};
