import{Component as e}from"react";/**
 * Keeps the course usable when the interface fails.
 *
 * @module     format_waypoint/components/ErrorBoundary
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */class r extends e{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?this.props.fallback:this.props.children}}export{r as default};
