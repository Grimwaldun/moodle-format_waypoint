var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * Root component of the Waypoint course format.
 *
 * Mounted automatically via data-react-component="@moodle/lms/format_waypoint/Pathway" by core/react_autoinit.
 *
 * @module     format_waypoint/Pathway
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useMemo } from "react";
import Nav from "@moodle/lms/core/nav/Nav";
import { translator } from "./common/format";
import { StringsContext } from "./common/strings";
import Banner from "./components/Banner";
import BadgesPanel from "./components/BadgesPanel";
import CurrentStep from "./components/CurrentStep";
import ErrorBoundary from "./components/ErrorBoundary";
import FocusView from "./components/FocusView";
import GeneralSection, { hasText } from "./components/GeneralSection";
import Hero from "./components/Hero";
import StepMap from "./components/StepMap";
import TeacherInsights from "./components/TeacherInsights";
function Pathway(props) {
  const fallback = /* @__PURE__ */ jsxDEV("ol", { className: "waypoint-error-steps", children: props.steps.map((step) => /* @__PURE__ */ jsxDEV("li", { children: step.status === "locked" ? step.name : /* @__PURE__ */ jsxDEV("a", { href: step.url, children: step.name }, void 0, false, {
    fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
    lineNumber: 48,
    columnNumber: 75
  }, this) }, step.id, false, {
    fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
    lineNumber: 48,
    columnNumber: 17
  }, this)) }, void 0, false, {
    fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
    lineNumber: 46,
    columnNumber: 9
  }, this);
  return /* @__PURE__ */ jsxDEV(ErrorBoundary, { fallback, children: /* @__PURE__ */ jsxDEV(PathwayContent, { ...props }, void 0, false, {
    fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
    lineNumber: 52,
    columnNumber: 47
  }, this) }, void 0, false, {
    fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
    lineNumber: 52,
    columnNumber: 12
  }, this);
}
__name(Pathway, "Pathway");
function PathwayContent(props) {
  const t = useMemo(() => translator(props.strings), [props.strings]);
  const { branding, steps, focus, general } = props;
  const style = {
    "--waypoint-accent": branding.accent,
    "--waypoint-accent-soft": branding.accentsoft,
    "--waypoint-accent-ring": branding.accentring,
    "--waypoint-accent-light": branding.accentlight,
    "--waypoint-banner": branding.bannercolor,
    "--waypoint-banner-panel": branding.bannerpanel,
    "--waypoint-banner-light": branding.bannerlight,
    "--waypoint-banner-muted": branding.bannermuted
  };
  if (focus) {
    const position = steps.findIndex((step2) => step2.id === focus.sectionid);
    const step = position >= 0 ? steps[position] : null;
    return /* @__PURE__ */ jsxDEV(StringsContext.Provider, { value: t, children: /* @__PURE__ */ jsxDEV("div", { className: "waypoint-root", style, children: step ? /* @__PURE__ */ jsxDEV(
      FocusView,
      {
        step,
        partid: focus.partid,
        nextStep: steps[position + 1] ?? null,
        backurl: focus.backurl,
        display: props.subsections,
        showStats: props.stats !== null
      },
      void 0,
      false,
      {
        fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
        lineNumber: 81,
        columnNumber: 29
      },
      this
    ) : /* @__PURE__ */ jsxDEV("p", { className: "waypoint-empty", children: t("ui:noactivities") }, void 0, false, {
      fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
      lineNumber: 84,
      columnNumber: 27
    }, this) }, void 0, false, {
      fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
      lineNumber: 78,
      columnNumber: 17
    }, this) }, void 0, false, {
      fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
      lineNumber: 77,
      columnNumber: 13
    }, this);
  }
  const current = steps.find((step) => step.status === "current") ?? null;
  return /* @__PURE__ */ jsxDEV(StringsContext.Provider, { value: t, children: /* @__PURE__ */ jsxDEV("div", { className: "waypoint-root", style, children: [
    /* @__PURE__ */ jsxDEV("div", { className: "waypoint-header", children: [
      /* @__PURE__ */ jsxDEV(Banner, { branding }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
        lineNumber: 96,
        columnNumber: 21
      }, this),
      /* @__PURE__ */ jsxDEV(
        Hero,
        {
          coursename: props.coursename,
          learner: props.learner,
          progress: props.progress,
          remaining: props.remaining,
          resume: props.resume,
          stats: props.stats,
          steps
        },
        void 0,
        false,
        {
          fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
          lineNumber: 97,
          columnNumber: 21
        },
        this
      )
    ] }, void 0, true, {
      fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
      lineNumber: 95,
      columnNumber: 17
    }, this),
    props.secondarynav && /* @__PURE__ */ jsxDEV("div", { className: "secondary-navigation waypoint-secondary-navigation d-print-none", children: /* @__PURE__ */ jsxDEV("div", { className: "secondarynav-tabbar navigation", children: /* @__PURE__ */ jsxDEV(Nav, { ...props.secondarynav }, void 0, false, {
      fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
      lineNumber: 110,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
      lineNumber: 109,
      columnNumber: 25
    }, this) }, void 0, false, {
      fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
      lineNumber: 108,
      columnNumber: 21
    }, this),
    general && hasText(general) && /* @__PURE__ */ jsxDEV(GeneralSection, { section: general }, void 0, false, {
      fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
      lineNumber: 114,
      columnNumber: 49
    }, this),
    /* @__PURE__ */ jsxDEV(StepMap, { steps, layout: props.layout, showStats: props.stats !== null, display: props.subsections }, void 0, false, {
      fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
      lineNumber: 115,
      columnNumber: 17
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "waypoint-columns", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "waypoint-column-main", children: current && /* @__PURE__ */ jsxDEV(
        CurrentStep,
        {
          step: current,
          focusmode: props.focusmode,
          display: props.subsections,
          showStats: props.stats !== null
        },
        void 0,
        false,
        {
          fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
          lineNumber: 119,
          columnNumber: 29
        },
        this
      ) }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
        lineNumber: 117,
        columnNumber: 21
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "waypoint-column-side", children: [
        props.stats && /* @__PURE__ */ jsxDEV(TeacherInsights, { students: props.stats.students, steps }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
          lineNumber: 124,
          columnNumber: 41
        }, this),
        general && !hasText(general) && /* @__PURE__ */ jsxDEV(GeneralSection, { section: general }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
          lineNumber: 125,
          columnNumber: 58
        }, this),
        /* @__PURE__ */ jsxDEV(
          BadgesPanel,
          {
            badges: props.badges,
            badgesurl: props.badgesurl,
            showCounts: !props.learner && props.stats !== null
          },
          void 0,
          false,
          {
            fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
            lineNumber: 126,
            columnNumber: 25
          },
          this
        )
      ] }, void 0, true, {
        fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
        lineNumber: 123,
        columnNumber: 21
      }, this)
    ] }, void 0, true, {
      fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
      lineNumber: 116,
      columnNumber: 17
    }, this)
  ] }, void 0, true, {
    fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
    lineNumber: 94,
    columnNumber: 13
  }, this) }, void 0, false, {
    fileName: "public/course/format/waypoint/js/esm/src/Pathway.tsx",
    lineNumber: 93,
    columnNumber: 9
  }, this);
}
__name(PathwayContent, "PathwayContent");
export {
  Pathway as default
};
//# sourceMappingURL=Pathway.dev.js.map
