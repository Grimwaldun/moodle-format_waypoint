var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * Keeps the course usable when the interface fails.
 *
 * @module     format_waypoint/components/ErrorBoundary
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { Component } from "react";
class ErrorBoundary extends Component {
  static {
    __name(this, "ErrorBoundary");
  }
  state = { failed: false };
  /**
   * Records the failure.
   *
   * @returns the new state
   */
  static getDerivedStateFromError() {
    return { failed: true };
  }
  /**
   * Renders the interface, or the fallback.
   *
   * @returns the content
   */
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
export {
  ErrorBoundary as default
};
//# sourceMappingURL=ErrorBoundary.dev.js.map
