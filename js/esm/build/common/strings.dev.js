var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * React context giving the components access to the language strings.
 *
 * @module     format_waypoint/common/strings
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { createContext, useContext } from "react";
import { translator } from "./format";
const StringsContext = createContext(translator({}));
function useStrings() {
  return useContext(StringsContext);
}
__name(useStrings, "useStrings");
export {
  StringsContext,
  useStrings
};
//# sourceMappingURL=strings.dev.js.map
