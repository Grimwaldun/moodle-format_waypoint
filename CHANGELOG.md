# Changelog

All notable changes to Waypoint (`format_waypoint`) are listed in this file, most recent version first.

## 0.2.2 (2026-12-27)

This version reduces the number of database queries. The content of the pages does not change.

### Changed

- The path is displayed with far fewer database reads, and their number no longer grows with the number of
  steps, activities or badges. On a test course with 20 steps, 40 activities, 23 badges and 200 learners:

  | Action | 0.2.1 | 0.2.2 |
  |---|---|---|
  | First visit of a learner | 123 | 16 |
  | Next visits of a learner | 70 | 3 |
  | First visit of a teacher | 142 | 18 |
  | Next visits of a teacher | 96 | 6 |
  | Renaming a section | 376 | 74 |

- Teacher insights are computed with grouped queries and cached. They can be up to 5 minutes old, and are
  computed again as soon as the course content changes.
- When a step is renamed, its badge is updated in the background by the Moodle cron. Choosing or removing the
  badge of a step still applies immediately.

## 0.2.1 (2026-12-27)

This version fixes security issues, display bugs and accessibility issues.

### Security

- The badge options now require the capabilities to create course badges and to configure their details and
  criteria (`moodle/badges:createbadge`, `moodle/badges:configuredetails` and
  `moodle/badges:configurecriteria`). Without them, the options are hidden, and ignored when the form is saved.
- With separate groups, teachers who cannot access all groups only see the insights of their own groups.
- The number of learners who earned each badge is no longer sent to learners in the page data.

### Added

- A "Mark as done" button for the activities that learners complete manually, including in focus mode.
- When the general section is not a step, it is now shown on the path: above the map if it has a text, or next
  to the badges if it only holds activities. The announcements forum therefore becomes visible.

### Fixed

- Text and media areas, activity descriptions and section summaries were not displayed.
- Special characters were escaped twice in names: "R&D" was displayed as `R&amp;D`.
- The page of a subsection, and the page of a general section without tracked activities, were displayed as
  empty.
- The built-in badges stayed active after the course switched to another format. They are now disabled
  immediately, and enabled again if the course returns to Waypoint.
- The loading indicator stayed forever when the interface failed to load. A simple version of the path is now
  displayed after 8 seconds.
- The reason why a step, part or activity is locked is now always visible, without hovering.
- The text colours of the banner adapt to keep a contrast ratio of at least 4.5:1.
- The heading levels and page landmarks are now correct for screen readers.
- The hint about unlocking the next step was displayed even without restrictions, and some counters used the
  plural for a single item.
