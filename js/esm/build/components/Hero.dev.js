var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * Course header: name, progress and the shortcut to the next activity.
 *
 * @module     format_waypoint/components/Hero
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useStrings } from "../common/strings";
import Icon from "./Icon";
import ProgressRing from "./ProgressRing";
function resumeMeta(resume, t) {
  const step = resume.stepname === t("ui:stepof", resume.stepnumber) ? resume.stepname : t("ui:resumetitle", { number: resume.stepnumber, name: resume.stepname });
  return resume.partname ? t("ui:resumepart", { step, part: resume.partname }) : step;
}
__name(resumeMeta, "resumeMeta");
function Hero({ coursename, learner, progress, remaining, resume, stats, steps }) {
  const t = useStrings();
  const overview = !learner && stats !== null;
  return /* @__PURE__ */ jsxDEV("section", { className: "waypoint-hero", "aria-labelledby": "waypoint-hero-title", "data-region": "waypoint-hero", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "waypoint-hero-main", children: [
      /* @__PURE__ */ jsxDEV("p", { className: "waypoint-hero-kicker", children: steps.length === 1 ? t("ui:stepsone") : t("ui:steps", steps.length) }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/Hero.tsx",
        lineNumber: 56,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("h1", { id: "waypoint-hero-title", className: "waypoint-hero-title", children: coursename }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/Hero.tsx",
        lineNumber: 57,
        columnNumber: 17
      }, this),
      resume && /* @__PURE__ */ jsxDEV("div", { className: "waypoint-resume", "data-region": "waypoint-resume", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "waypoint-resume-icon", children: /* @__PURE__ */ jsxDEV(Icon, { name: "play", size: 22 }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/Hero.tsx",
          lineNumber: 60,
          columnNumber: 64
        }, this) }, void 0, false, {
          fileName: "public/course/format/waypoint/js/esm/src/components/Hero.tsx",
          lineNumber: 60,
          columnNumber: 25
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "waypoint-resume-text", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "waypoint-resume-label", children: t("ui:resume") }, void 0, false, {
            fileName: "public/course/format/waypoint/js/esm/src/components/Hero.tsx",
            lineNumber: 62,
            columnNumber: 29
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "waypoint-resume-name", children: resume.name }, void 0, false, {
            fileName: "public/course/format/waypoint/js/esm/src/components/Hero.tsx",
            lineNumber: 63,
            columnNumber: 29
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "waypoint-resume-meta", children: resumeMeta(resume, t) }, void 0, false, {
            fileName: "public/course/format/waypoint/js/esm/src/components/Hero.tsx",
            lineNumber: 64,
            columnNumber: 29
          }, this)
        ] }, void 0, true, {
          fileName: "public/course/format/waypoint/js/esm/src/components/Hero.tsx",
          lineNumber: 61,
          columnNumber: 25
        }, this),
        /* @__PURE__ */ jsxDEV("a", { className: "waypoint-resume-button", href: resume.url, "data-action": "waypoint-resume", children: [
          t("ui:continue"),
          /* @__PURE__ */ jsxDEV(Icon, { name: "arrow-right" }, void 0, false, {
            fileName: "public/course/format/waypoint/js/esm/src/components/Hero.tsx",
            lineNumber: 70,
            columnNumber: 29
          }, this)
        ] }, void 0, true, {
          fileName: "public/course/format/waypoint/js/esm/src/components/Hero.tsx",
          lineNumber: 68,
          columnNumber: 25
        }, this)
      ] }, void 0, true, {
        fileName: "public/course/format/waypoint/js/esm/src/components/Hero.tsx",
        lineNumber: 59,
        columnNumber: 21
      }, this)
    ] }, void 0, true, {
      fileName: "public/course/format/waypoint/js/esm/src/components/Hero.tsx",
      lineNumber: 55,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "waypoint-hero-progress", children: [
      overview ? /* @__PURE__ */ jsxDEV(
        ProgressRing,
        {
          percentage: stats.average,
          label: t("ui:averagelabel", stats.average),
          caption: t("ui:average")
        },
        void 0,
        false,
        {
          fileName: "public/course/format/waypoint/js/esm/src/components/Hero.tsx",
          lineNumber: 77,
          columnNumber: 21
        },
        this
      ) : /* @__PURE__ */ jsxDEV(
        ProgressRing,
        {
          percentage: progress.percentage,
          label: t("ui:progresslabel", {
            percentage: progress.percentage,
            completed: progress.completed,
            total: progress.total
          }),
          caption: t("ui:completed")
        },
        void 0,
        false,
        {
          fileName: "public/course/format/waypoint/js/esm/src/components/Hero.tsx",
          lineNumber: 83,
          columnNumber: 21
        },
        this
      ),
      overview && /* @__PURE__ */ jsxDEV("p", { className: "waypoint-hero-remaining", children: stats.students === 1 ? t("ui:studentsenrolledone") : t("ui:studentsenrolled", stats.students) }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/Hero.tsx",
        lineNumber: 91,
        columnNumber: 21
      }, this),
      !overview && remaining && /* @__PURE__ */ jsxDEV("p", { className: "waypoint-hero-remaining", children: t("ui:remaining", remaining) }, void 0, false, {
        fileName: "public/course/format/waypoint/js/esm/src/components/Hero.tsx",
        lineNumber: 95,
        columnNumber: 44
      }, this)
    ] }, void 0, true, {
      fileName: "public/course/format/waypoint/js/esm/src/components/Hero.tsx",
      lineNumber: 75,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "public/course/format/waypoint/js/esm/src/components/Hero.tsx",
    lineNumber: 54,
    columnNumber: 9
  }, this);
}
__name(Hero, "Hero");
export {
  Hero as default,
  resumeMeta
};
//# sourceMappingURL=Hero.dev.js.map
