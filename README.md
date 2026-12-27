# Waypoint: a learning path course format for Moodle 5.3 (`format_waypoint`)

> [!NOTE]
> **Disclaimer:** This plugin was developed entirely in my spare time. As a result, I can't promise
> that new features will be added, or that it will be maintained in the long run. Bug reports and
> pull requests are always welcome, but please be patient, and feel free to fork the project if you
> need something faster or more specific. Thanks for understanding! 🙂
>
> ☕ Enjoying my plugins?
>
> If you'd like to support my work, feel free to visit my Ko-fi page and buy me a coffee!
>
> Every contribution is greatly appreciated. Thank you for your support! ❤️
>
> [![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/Y7P72C1WWC)

A course format for **Moodle 5.3** that presents the course as a visual path made of steps:
progress, a "Resume" shortcut, focus mode, built-in Moodle badges and an appearance matching
your institution's colours.

The technical name is `format_waypoint`. In English, the format is displayed as
"Waypoint (learning path)"; in French, as "Parcours".

## Features

- **Progress map** (React): each section is a step (completed, in progress, available, locked),
  linked to the others along a path or displayed as a grid. Learners can switch between both views.
- **Header**: the path banner replaces the theme's page header, and the course secondary
  navigation (Course, Participants, Grades…) is displayed right below it.
- **Resume**: a shortcut to the next activity to do.
- **Progress**: overall percentage and estimated remaining time (based on each step's duration).
- **Focus mode**: a section page (`/course/section.php`) shows its activities one at a time.
  Moodle 5.3's linear navigation takes over inside the activities.
- **Teacher insights**: completion rate of each step and an alert on drop-off points
  (`report/progress:view` capability). With separate groups, teachers who cannot access all groups
  only see the learners of their own groups. These figures are refreshed every 5 minutes.
- **Built-in badges**: "First steps", "Halfway", "Path completed" and one badge per step
  (optional). These are **real Moodle course badges**: Moodle awards them itself when activities
  are completed, they appear in the user profile and can be exported as Open Badges.
  Their criteria automatically follow the activities that have completion enabled.
- **Texts and summaries**: section summaries, text and media areas and activity descriptions are
  shown in the current step and in focus mode. Activities completed manually can be ticked there.
  When the general section is not a step, it is presented above the map if it has a text, or next to
  the badges if it only holds activities such as the announcements.
- **Appearance** on two levels:
  - institution (site administration): primary colour, banner colour, default banner, permission
    to customise, rejection of low-contrast colours (WCAG 2.2 AA), enforced banner;
  - course: colours, banner, banner height and positioning.
- **Subsections**: the subsections of a step become its parts. They can be shown as collapsible
  groups of activities with their own progress (default), as a small path of milestones inside the
  step, or merged into the step. Step cards show one progress segment per part, a locked part shows
  why, the "Resume" shortcut names the part, teachers see the completion rate of each part, and an
  optional badge can be awarded for each part. Hidden and empty subsections are not shown.
- **Editing**: in edit mode, Moodle's standard course editor is used, below the banner.
  All core editing features remain available.
- **Loading and no JavaScript**: a loader is displayed until the React interface is mounted;
  without JavaScript, or if the interface is not mounted after 8 seconds, a server-side rendering is
  displayed instead.

## Installation

1. Copy the `waypoint` folder to `public/course/format/` in your Moodle 5.3 site.
2. Run the upgrade (`php admin/cli/upgrade.php` or the *Notifications* page).
3. Configure the appearance in *Site administration > Plugins > Course formats > Waypoint (learning path)*.
4. Choose the "Waypoint (learning path)" format in a course's settings.

Built-in badges require badges and course badges to be enabled on the site
(`enablebadges` and `badges_allowcoursebadges`), and activity completion to be enabled in the course.
Their options are only offered to users who can create, configure and set the criteria of course badges
(`moodle/badges:createbadge`, `configuredetails` and `configurecriteria`).

The compiled `js/esm/build/` files are shipped with the plugin: nothing to build to use it.

## Course settings

In *Course settings > Course format*:

| Setting | Purpose |
|---|---|
| Default view | Map or grid |
| "Resume" shortcut | Show the next activity or not |
| Focus mode | Allow a step to be opened in focus mode |
| Primary colour, banner colour | Empty = institution colours |
| Banner, height, positioning | Empty = institution banner |
| Built-in badges | Enables or disables all the format's badges |
| First steps / Halfway / Path completed badge | Enables, disables and renames each badge |
| Step badges | Allows one badge per step (chosen in the step settings) |
| Part badges | Creates one badge per subsection |
| Subsections | Groups of activities, small path inside the step, or merged into the step |

In each step's settings: **estimated duration** (minutes) and **badge for this step**.

A "Manage course badges" link leads to Moodle's standard badge management, to change the image,
description or criteria. Moodle locks a badge once it has been awarded: the format no longer
changes its criteria, and disabling it keeps the badges already earned.

## Development

### React interface

Sources are in `js/esm/src` (TypeScript + React 19), the build in `js/esm/build`.
The root component `@moodle/lms/format_waypoint/Pathway` is mounted automatically by
`core/react_autoinit`. Language strings are resolved server-side and passed in the props.

From the Moodle root (after `npm install`):

```bash
npx grunt esm                                    # builds js/esm/build
npx jest public/course/format/waypoint           # Jest tests
npx eslint --ext .ts,.tsx public/course/format/waypoint/js/esm
```

`js/esm/src/swizzle.json` declares which components a theme can replace or wrap
(`./scripts/swizzle.mjs`).

### PHP tests

```bash
php public/admin/tool/phpunit/cli/init.php
vendor/bin/phpunit --testsuite format_waypoint_testsuite

php public/admin/tool/behat/cli/init.php
vendor/bin/behat --config <behat_dataroot>/behatrun/behat/behat.yml --tags=@format_waypoint
```

### Coding style

The code follows the Moodle coding style and passes `phpcs --standard=moodle-extra` with no
errors or warnings.

## Structure

```
classes/local/badge_manager.php   Built-in badges (creation, criteria, activation)
classes/local/branding.php        Colours, WCAG contrast, banner
classes/local/hook_callbacks.php  Hides the theme header and secondary navigation on the path page
classes/local/structure.php       Sections → steps (subsections included)
classes/output/pathway.php        Path data (React props + server-side rendering)
classes/output/renderer.php       Path in view mode, standard editor in edit mode
classes/observer.php, task/       Badge synchronisation when the course changes
backup/moodle2/                   Backup and restore of badge links
js/esm/src/                       React interface
pix/badges/                       Badge images (source SVG and PNG used by Moodle)
```

## Known limitations

- The estimated duration is set per step, not per activity.
- The French language pack is included in the plugin. For publication on moodle.org, it will have
  to go through AMOS (only English is accepted in the plugin repository).

## License

GNU GPL v3 or later.
