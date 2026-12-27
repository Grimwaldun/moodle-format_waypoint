var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * Button to tick an activity whose completion is manual.
 *
 * @module     format_waypoint/components/CompletionButton
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useState } from "react";
import { toggleCompletion } from "../common/completion";
import { useStrings } from "../common/strings";
import Icon from "./Icon";
function CompletionButton({ activity }) {
  const t = useStrings();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  if (!activity.manual) {
    return null;
  }
  const complete = activity.completion === "complete";
  const toggle = /* @__PURE__ */ __name(async () => {
    setBusy(true);
    setFailed(false);
    try {
      await toggleCompletion(activity.id, !complete);
    } catch {
      setFailed(true);
      setBusy(false);
    }
  }, "toggle");
  return /* @__PURE__ */ jsxDEV("div", { className: "waypoint-completion", children: [
    /* @__PURE__ */ jsxDEV(
      "button",
      {
        type: "button",
        className: "waypoint-secondary-button",
        onClick: toggle,
        disabled: busy,
        "data-action": "waypoint-toggle-completion",
        children: [
          !complete && /* @__PURE__ */ jsxDEV(Icon, { name: "check", size: 16 }, void 0, false, {
            fileName: "public/course/format/waypoint/js/esm/src/components/CompletionButton.tsx",
            lineNumber: 66,
            columnNumber: 31
          }, this),
          t(complete ? "ui:marktodo" : "ui:markdone"),
          /* @__PURE__ */ jsxDEV("span", { className: "visually-hidden", children: [
            " ",
            activity.name
          ] }, void 0, true, {
            fileName: "public/course/format/waypoint/js/esm/src/components/CompletionButton.tsx",
            lineNumber: 68,
            columnNumber: 17
          }, this)
        ]
      },
      void 0,
      true,
      {
        fileName: "public/course/format/waypoint/js/esm/src/components/CompletionButton.tsx",
        lineNumber: 59,
        columnNumber: 13
      },
      this
    ),
    failed && /* @__PURE__ */ jsxDEV("span", { className: "waypoint-completion-error", role: "alert", children: t("ui:completionerror") }, void 0, false, {
      fileName: "public/course/format/waypoint/js/esm/src/components/CompletionButton.tsx",
      lineNumber: 70,
      columnNumber: 24
    }, this)
  ] }, void 0, true, {
    fileName: "public/course/format/waypoint/js/esm/src/components/CompletionButton.tsx",
    lineNumber: 58,
    columnNumber: 9
  }, this);
}
__name(CompletionButton, "CompletionButton");
export {
  CompletionButton as default
};
//# sourceMappingURL=CompletionButton.dev.js.map
