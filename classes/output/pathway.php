<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

namespace format_waypoint\output;

use cm_info;
use completion_info;
use core\context\course as context_course;
use core\output\named_templatable;
use core\output\renderable;
use core\output\renderer_base;
use core\url;
use core_courseformat\base as course_format;
use core_courseformat\output\local\content\section\summary;
use course_modinfo;
use format_waypoint\local\badge_manager;
use format_waypoint\local\branding;
use format_waypoint\local\structure;
use section_info;

/**
 * The learning path shown to the users when the course is not being edited.
 *
 * The page renders a React component. The same data feeds a server-side rendering which is shown
 * until the component is mounted, and to the browsers without JavaScript.
 *
 * @package    format_waypoint
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class pathway implements named_templatable, renderable {
    /** @var string The React component mounted on the page. */
    public const COMPONENT = '@moodle/lms/format_waypoint/Pathway';

    /** @var string Step whose tracked activities are all complete. */
    public const STATUS_DONE = 'done';

    /** @var string First step the user still has to work on. */
    public const STATUS_CURRENT = 'current';

    /** @var string Step the user can open. */
    public const STATUS_AVAILABLE = 'available';

    /** @var string Step the user cannot open yet. */
    public const STATUS_LOCKED = 'locked';

    /** @var string[] Language strings used by the component. */
    protected const STRINGS = [
        'activitiescount', 'activitycount', 'availabilitynote', 'average', 'averagelabel', 'badgeawarded', 'badgeawardedone',
        'badgeearned', 'badgeearnedon', 'badgelocked', 'badges', 'badgesall', 'completed', 'completionerror', 'completionrate',
        'continue', 'currentstep', 'dropoff', 'dropoffdesc', 'failed', 'focusback', 'focusmodeopen', 'focusnext',
        'focusprevious', 'layoutgrid', 'layoutpath', 'markdone', 'marktodo', 'nextstep', 'noactivities', 'openactivity', 'openstep',
        'partcompletionrate', 'partcount', 'partscount', 'partslabel', 'pathway', 'progress', 'progresslabel', 'remaining',
        'resume', 'resumepart', 'resumetitle', 'statusavailable', 'statuscurrent', 'statusdone', 'statuslocked',
        'stepcompletion', 'stepof', 'steps', 'stepsone',
        'studentsenrolled', 'studentsenrolledone', 'teacherinsights', 'todo', 'viewlayout',
    ];

    /** @var bool Whether the completion of the user is tracked. */
    protected bool $learner = false;

    /** @var branding The colours and the banner of the course. */
    protected readonly branding $branding;

    /** @var array|null The computed props, cached. */
    protected ?array $props = null;

    /**
     * Constructor.
     *
     * @param course_format $format the course format
     * @param int $userid the user the path is computed for
     * @param int|null $focussectionid the step shown in focus mode, if any
     * @param array|null $secondarynav the secondary navigation shown below the hero, as exported by
     *     {@see \core\navigation\output\more_menu::export_for_template()}
     */
    public function __construct(
        /** @var course_format the course format */
        protected readonly course_format $format,
        /** @var int the user the path is computed for */
        protected readonly int $userid,
        /** @var int|null the step shown in focus mode */
        protected readonly ?int $focussectionid = null,
        /** @var array|null the secondary navigation shown below the hero */
        protected readonly ?array $secondarynav = null,
    ) {
        $this->branding = new branding($format);
    }

    #[\Override]
    public function get_template_name(renderer_base $renderer): string {
        return 'format_waypoint/pathway';
    }

    #[\Override]
    public function export_for_template(renderer_base $output): array {
        $props = $this->get_props();
        $branding = $this->branding;
        $secondarynav = null;
        if ($props['focus'] === null && !empty($this->secondarynav['reactprops'])) {
            $props['secondarynav'] = json_decode($this->secondarynav['reactprops'], true);
            $secondarynav = $this->secondarynav;
        } else {
            $props['secondarynav'] = null;
        }
        $data = $props;
        foreach ($data['steps'] as $index => $step) {
            $data['steps'][$index]['groups'] = $this->group_activities($step, $props['subsections']);
        }
        if ($data['general']) {
            $data['general']['groups'] = $this->group_activities($data['general'], $props['subsections']);
        }
        $focusstep = $this->get_focus_step($props);
        if ($focusstep) {
            $focusstep['groups'] = $this->group_activities($focusstep, $props['subsections']);
        }
        return [
            'component' => self::COMPONENT,
            'props' => json_encode($props, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE),
            'cssvariables' => $branding->get_css_variables(),
            'data' => $data,
            'hasbanner' => !empty($props['branding']['bannerurl']),
            'focus' => $props['focus'] !== null,
            'focusstep' => $focusstep,
            'progresswidth' => $props['progress']['percentage'] . '%',
            'secondarynavfallback' => $secondarynav,
            'str' => [
                'badges' => $props['strings']['ui:badges'],
                'continue' => $props['strings']['ui:continue'],
                'loading' => get_string('loadingpathway', 'format_waypoint'),
                'pathway' => $props['strings']['ui:pathway'],
                'progress' => $props['strings']['ui:progress'],
                'resume' => $props['strings']['ui:resume'],
            ],
        ];
    }

    /**
     * Groups the activities of a step by part, for the server-side rendering.
     *
     * @param array $step the exported step
     * @param string $display how the subsections are displayed
     * @return array[] groups with the part name (empty for the activities placed directly in the step), the reason
     *     why the part is locked and the activities
     */
    protected function group_activities(array $step, string $display): array {
        if ($display === \format_waypoint::SUBSECTIONS_MERGED || empty($step['parts'])) {
            return $step['activities'] ? [['partname' => '', 'partlock' => '', 'activities' => $step['activities']]] : [];
        }
        $parts = array_column($step['parts'], null, 'id');
        $groups = [];
        $seen = [];
        foreach ($step['activities'] as $activity) {
            $key = $activity['partid'];
            $last = array_key_last($groups);
            if ($last === null || $groups[$last]['key'] !== $key) {
                $groups[] = [
                    'key' => $key,
                    'partname' => $key ? $parts[$key]['name'] : '',
                    'partlock' => '',
                    'activities' => [],
                ];
                $seen[$key] = true;
            }
            $groups[array_key_last($groups)]['activities'][] = $activity;
        }
        foreach ($parts as $id => $part) {
            if (empty($seen[$id]) && $part['status'] === self::STATUS_LOCKED) {
                $groups[] = [
                    'key' => $id,
                    'partname' => $part['name'],
                    'partlock' => $part['availability'] ?: get_string('ui:statuslocked', 'format_waypoint'),
                    'activities' => [],
                ];
            }
        }
        return array_map(fn($group) => array_diff_key($group, ['key' => true]), $groups);
    }

    /**
     * The step displayed in focus mode, for the server-side rendering.
     *
     * @param array $props the component props
     * @return array|null
     */
    protected function get_focus_step(array $props): ?array {
        if ($props['focus'] === null) {
            return null;
        }
        foreach ($props['steps'] as $step) {
            if ($step['id'] === $props['focus']['sectionid']) {
                return $step;
            }
        }
        return null;
    }

    /**
     * The props of the React component.
     *
     * @return array
     */
    public function get_props(): array {
        if ($this->props !== null) {
            return $this->props;
        }

        $course = $this->format->get_course();
        $context = context_course::instance($course->id);
        $modinfo = get_fast_modinfo($course, $this->userid);
        $options = $this->format->get_format_options();
        $completion = new completion_info($course);

        $steps = [];
        $resume = null;
        $completed = 0;
        $total = 0;
        $remainingminutes = 0;
        $hasdurations = false;
        $foundcurrent = false;
        // Teachers and managers have no progress of their own: they see the progress of the learners instead.
        $learner = is_enrolled($context, $this->userid, 'moodle/course:isincompletionreports', true);
        $this->learner = $learner;
        [$focusid, $focuspartid] = $this->get_focus_section($modinfo);

        foreach (structure::get_steps($modinfo) as $section) {
            if (!$section->uservisible && empty($section->availableinfo)) {
                continue;
            }
            $step = $this->export_step($section, $completion);
            $completed += $step['completed'];
            $total += $step['total'];

            if ($learner && $step['status'] !== self::STATUS_LOCKED && $step['status'] !== self::STATUS_DONE && !$foundcurrent) {
                if ($step['total'] > 0) {
                    $step['status'] = self::STATUS_CURRENT;
                    $foundcurrent = true;
                    foreach ($step['parts'] as $index => $part) {
                        if ($part['status'] === self::STATUS_AVAILABLE && $part['total'] > 0) {
                            $step['parts'][$index]['status'] = self::STATUS_CURRENT;
                            break;
                        }
                    }
                }
            }

            if ($step['durationminutes'] > 0) {
                $hasdurations = true;
                if ($step['status'] !== self::STATUS_DONE) {
                    $left = $step['total'] > 0 ? 1 - ($step['completed'] / $step['total']) : 1;
                    $remainingminutes += (int)round($step['durationminutes'] * $left);
                }
            }

            if ($learner && $resume === null && !empty($options['showresume']) && $step['status'] !== self::STATUS_LOCKED) {
                foreach ($step['activities'] as $index => $activity) {
                    if (
                        $activity['tracked'] && $activity['completion'] !== 'complete' && $activity['available']
                            && ($activity['url'] || $activity['manual'])
                    ) {
                        $resume = [
                            'cmid' => $activity['id'],
                            'name' => $activity['name'],
                            'modname' => $activity['modfullname'],
                            'iconurl' => $activity['iconurl'],
                            // Texts have no page of their own: they are ticked on the page of their step.
                            'url' => $activity['url'] ?? $step['focusurl'],
                            'stepname' => $step['name'],
                            'stepnumber' => $step['number'],
                            'partname' => null,
                            'duration' => $step['duration'],
                        ];
                        foreach ($step['parts'] as $part) {
                            if ($part['id'] === $activity['partid']) {
                                $resume['partname'] = $part['name'];
                            }
                        }
                        $step['activities'][$index]['next'] = true;
                        break;
                    }
                }
            }
            if ($focusid ? $step['id'] === $focusid : $step['status'] === self::STATUS_CURRENT) {
                $step = $this->add_contents($step, $section);
            }
            $steps[] = $step;
        }

        $badges = (new badge_manager($course->id))->export_for_user($this->userid);
        $shownsections = [];
        foreach ($steps as $index => $step) {
            $shownsections[] = $step['id'];
            foreach ($badges as $badge) {
                if ($badge['type'] === badge_manager::TYPE_STEP && $badge['sectionid'] === $step['id']) {
                    $steps[$index]['badge'] = $badge;
                }
                foreach ($step['parts'] as $partindex => $part) {
                    $shownsections[] = $part['id'];
                    if ($badge['type'] === badge_manager::TYPE_PART && $badge['sectionid'] === $part['id']) {
                        $steps[$index]['parts'][$partindex]['badge'] = $badge;
                    }
                }
            }
        }

        $stats = $this->get_teacher_stats($steps, $context);
        if ($stats !== null) {
            foreach ($badges as $index => $badge) {
                $badges[$index]['issuedcount'] = $stats['awards'][$badge['id']] ?? 0;
            }
            foreach ($steps as $index => $step) {
                $steps[$index]['completionrate'] = $stats['rates'][$step['id']] ?? null;
                $steps[$index]['dropoff'] = in_array($step['id'], $stats['dropoffs'], true);
                foreach ($step['parts'] as $partindex => $part) {
                    $steps[$index]['parts'][$partindex]['completionrate'] = $stats['partrates'][$part['id']] ?? null;
                }
            }
        }

        $focus = null;
        $general = $this->export_general_section($modinfo, $completion, array_column($steps, 'id'));
        if ($focusid) {
            if ($general && $general['id'] === $focusid) {
                array_unshift($steps, $general);
            }
            $general = null;
            $focus = [
                'sectionid' => $focusid,
                'partid' => $focuspartid,
                'backurl' => (new url('/course/view.php', ['id' => $course->id]))->out(false),
            ];
        }

        $layout = ($options['layout'] ?? '') === \format_waypoint::LAYOUT_GRID
            ? \format_waypoint::LAYOUT_GRID
            : \format_waypoint::LAYOUT_PATH;

        $this->props = [
            'courseid' => (int)$course->id,
            'coursename' => structure::plain_text(format_string($course->fullname, true, ['context' => $context])),
            'layout' => $layout,
            'focusmode' => !empty($options['focusmode']),
            'learner' => $learner,
            'progress' => [
                'completed' => $completed,
                'total' => $total,
                'percentage' => $total > 0 ? (int)floor(100 * $completed / $total) : 0,
            ],
            'remaining' => $hasdurations && $remainingminutes > 0 ? format_time($remainingminutes * MINSECS) : null,
            'resume' => $resume,
            'general' => $general,
            'steps' => $steps,
            'subsections' => $this->get_subsection_display($options),
            'badges' => array_values(array_filter(
                $badges,
                fn($badge) => !in_array($badge['type'], [badge_manager::TYPE_STEP, badge_manager::TYPE_PART], true)
                    || in_array($badge['sectionid'], $shownsections, true),
            )),
            'badgesurl' => $badges
                ? (new url('/badges/view.php', ['type' => BADGE_TYPE_COURSE, 'id' => $course->id]))->out(false)
                : null,
            'branding' => $this->branding->export(),
            'stats' => $stats === null ? null : ['students' => $stats['students'], 'average' => $stats['average']],
            'focus' => $focus,
            'strings' => $this->get_strings(),
        ];
        return $this->props;
    }

    /**
     * The step shown in focus mode, and its part when the page is the one of a subsection.
     *
     * @param course_modinfo $modinfo the course information
     * @return int[] the section id of the step and the one of the part, 0 when there is none
     */
    protected function get_focus_section(course_modinfo $modinfo): array {
        if (!$this->focussectionid) {
            return [0, 0];
        }
        $section = $modinfo->get_section_info_by_id($this->focussectionid);
        $parent = $section?->get_component_instance()?->get_parent_section();
        return $parent ? [(int)$parent->id, (int)$section->id] : [$this->focussectionid, 0];
    }

    /**
     * Exports the general section when it has something to show but is not a step.
     *
     * @param course_modinfo $modinfo the course information
     * @param completion_info $completion the completion helper
     * @param int[] $stepids the section ids of the steps
     * @return array|null
     */
    protected function export_general_section(course_modinfo $modinfo, completion_info $completion, array $stepids): ?array {
        $section = $modinfo->get_section_info(0);
        if (!$section || !$section->uservisible || in_array((int)$section->id, $stepids, true)) {
            return null;
        }
        $general = $this->add_contents($this->export_step($section, $completion), $section);
        return $general['activities'] || $general['summary'] !== '' ? $general : null;
    }

    /**
     * Adds the texts of a step: its summary, and the texts and descriptions shown with its activities.
     *
     * Only the steps whose activities are listed on the page need them.
     *
     * @param array $step the exported step
     * @param section_info $section the section
     * @return array the step
     */
    protected function add_contents(array $step, section_info $section): array {
        if ($step['status'] === self::STATUS_LOCKED) {
            return $step;
        }
        $summary = (new summary($this->format, $section))->format_summary_text();
        $step['summary'] = html_is_blank($summary) ? '' : $summary;
        $modinfo = $section->modinfo;
        foreach ($step['activities'] as $index => $activity) {
            $cm = $modinfo->get_cm($activity['id']);
            if ($cm->uservisible) {
                $step['activities'][$index]['content'] = $cm->get_formatted_content(['overflowdiv' => true, 'noclean' => true]);
            }
        }
        return $step;
    }

    /**
     * How the subsections are displayed in the course.
     *
     * @param array $options the course format options
     * @return string one of the SUBSECTIONS_ constants of the format
     */
    protected function get_subsection_display(array $options): string {
        $display = $options['subsectiondisplay'] ?? \format_waypoint::SUBSECTIONS_GROUPS;
        $allowed = [
            \format_waypoint::SUBSECTIONS_MERGED,
            \format_waypoint::SUBSECTIONS_GROUPS,
            \format_waypoint::SUBSECTIONS_STEPS,
        ];
        return in_array($display, $allowed, true) ? $display : \format_waypoint::SUBSECTIONS_GROUPS;
    }

    /**
     * Exports one step.
     *
     * @param section_info $section the section
     * @param completion_info $completion the completion helper
     * @return array
     */
    protected function export_step(section_info $section, completion_info $completion): array {
        $locked = !$section->uservisible || !$section->available;

        // Subsections become the parts of the step.
        $partofcm = [];
        $parts = [];
        foreach (structure::get_step_parts($section) as $part) {
            $delegated = $part['section'];
            $hidden = !$delegated->uservisible && empty($delegated->availableinfo);
            if ($hidden || !$part['cm']->is_visible_on_course_page() || empty($part['cms'])) {
                // Hidden or empty subsections are not shown, as in the core course page.
                foreach ($part['cms'] as $cm) {
                    $partofcm[$cm->id] = -1;
                }
                continue;
            }
            $partlocked = !$delegated->uservisible || !$delegated->available;
            foreach ($part['cms'] as $cm) {
                $partofcm[$cm->id] = (int)$delegated->id;
            }
            $parts[(int)$delegated->id] = [
                'id' => (int)$delegated->id,
                'cmid' => (int)$part['cm']->id,
                'name' => structure::plain_text($part['cm']->get_formatted_name()),
                'status' => $partlocked ? self::STATUS_LOCKED : self::STATUS_AVAILABLE,
                'availability' => $partlocked ? $this->availability_text($delegated) : '',
                'completed' => 0,
                'total' => 0,
                'percentage' => 0,
                'activitycount' => 0,
                'badge' => null,
                'completionrate' => null,
            ];
        }

        $activities = [];
        $done = 0;
        $tracked = 0;
        $activitycount = 0;
        $allcms = structure::get_step_cms($section);
        foreach ($allcms as $cm) {
            $partid = $partofcm[$cm->id] ?? 0;
            if ($partid === -1) {
                continue;
            }
            if ($partid && $parts[$partid]['status'] === self::STATUS_LOCKED) {
                // Locked parts only tell how many activities they hold.
                if ($cm->visible && ($cm->url || structure::is_trackable($cm))) {
                    $parts[$partid]['activitycount']++;
                }
                continue;
            }
            if (!$cm->is_visible_on_course_page()) {
                continue;
            }
            $istracked = structure::is_trackable($cm) && $completion->is_enabled($cm);
            if (!$istracked && !$cm->url && (string)$cm->content === '') {
                continue;
            }
            $activity = $this->export_activity($cm, $istracked, $completion);
            $activity['partid'] = $partid;
            if ($istracked) {
                $tracked++;
                if ($activity['completion'] === 'complete') {
                    $done++;
                }
            }
            // Texts that are not tracked are shown, but they are not activities to do.
            $counts = $istracked || $cm->url;
            $activitycount += $counts ? 1 : 0;
            if ($partid) {
                $parts[$partid]['activitycount'] += $counts ? 1 : 0;
                if ($istracked) {
                    $parts[$partid]['total']++;
                    if ($activity['completion'] === 'complete') {
                        $parts[$partid]['completed']++;
                    }
                }
            }
            $activities[] = $activity;
        }
        foreach ($parts as $id => $part) {
            if ($part['status'] !== self::STATUS_LOCKED && $part['total'] > 0) {
                $parts[$id]['percentage'] = (int)floor(100 * $part['completed'] / $part['total']);
                if ($part['completed'] === $part['total']) {
                    $parts[$id]['status'] = self::STATUS_DONE;
                }
            }
        }

        $lockedparts = count(array_filter($parts, fn($part) => $part['status'] === self::STATUS_LOCKED));
        if ($locked) {
            $status = self::STATUS_LOCKED;
        } else if ($tracked > 0 && $done === $tracked && $lockedparts === 0) {
            $status = self::STATUS_DONE;
        } else {
            $status = self::STATUS_AVAILABLE;
        }

        $duration = (int)$section->estimatedduration;
        $availability = $this->availability_text($section);

        return [
            'id' => (int)$section->id,
            'number' => (int)$section->sectionnum,
            'name' => structure::plain_text($this->format->get_section_name($section)),
            'summary' => '',
            'url' => $this->format->get_view_url($section, ['navigation' => true])->out(false),
            'focusurl' => (new url('/course/section.php', ['id' => $section->id]))->out(false),
            'status' => $status,
            'availability' => $availability,
            'completed' => $done,
            'total' => $tracked,
            'percentage' => $tracked > 0 ? (int)floor(100 * $done / $tracked) : 0,
            'durationminutes' => $duration,
            'duration' => $duration > 0 ? format_time($duration * MINSECS) : null,
            'activities' => $locked ? [] : $activities,
            'activitycount' => $locked
                ? count(array_filter($allcms, fn($cm) => $cm->visible && ($cm->url || structure::is_trackable($cm))))
                : $activitycount + array_sum(array_map(
                    fn($part) => $part['status'] === self::STATUS_LOCKED ? $part['activitycount'] : 0,
                    $parts,
                )),
            'parts' => $locked ? [] : array_values($parts),
            'badge' => null,
            'completionrate' => null,
            'dropoff' => false,
        ];
    }

    /**
     * Plain text explaining why a section, a subsection or an activity is not available.
     *
     * @param section_info|cm_info $item the section or the course module
     * @return string
     */
    protected function availability_text(section_info|cm_info $item): string {
        if ($item->available || empty($item->availableinfo)) {
            return '';
        }
        return structure::plain_text(\core_availability\info::format_info($item->availableinfo, $item->course));
    }

    /**
     * Exports one activity.
     *
     * @param cm_info $cm the course module
     * @param bool $tracked whether the completion is tracked
     * @param completion_info $completion the completion helper
     * @return array
     */
    protected function export_activity(cm_info $cm, bool $tracked, completion_info $completion): array {
        global $USER;

        $state = 'none';
        if ($tracked) {
            // Loads the completion of the whole course at once.
            $data = $completion->get_data($cm, true, $this->userid);
            $state = match ((int)$data->completionstate) {
                COMPLETION_COMPLETE, COMPLETION_COMPLETE_PASS => 'complete',
                COMPLETION_COMPLETE_FAIL => 'failed',
                default => 'incomplete',
            };
        }
        return [
            'id' => (int)$cm->id,
            'name' => structure::plain_text($cm->get_formatted_name()),
            'modname' => $cm->modname,
            'modfullname' => (string)$cm->get_module_type_name(),
            'iconurl' => $cm->get_icon_url()->out(false),
            'url' => ($cm->uservisible && $cm->url) ? $cm->url->out(false) : null,
            'available' => (bool)$cm->available,
            'availability' => $this->availability_text($cm),
            'content' => '',
            // Whether the user can tick the activity as done.
            'manual' => $tracked && $cm->uservisible && $this->learner && $this->userid === (int)$USER->id
                && (int)$cm->completion === COMPLETION_TRACKING_MANUAL,
            'tracked' => $tracked,
            'completion' => $state,
            'next' => false,
            'partid' => 0,
        ];
    }

    /**
     * Completion rates of the steps, for the users who can follow the progress of the learners.
     *
     * A step is completed by a learner when all its tracked activities are complete. A drop-off is a step
     * completed by less than half of the learners while the previous step was completed by most of them.
     *
     * The result is kept for a few minutes, see db/caches.php.
     *
     * With separate groups, only the learners of the groups of the user count, unless they can access all groups.
     *
     * @param array $steps the exported steps
     * @param context_course $context the course context
     * @return array|null null when the user cannot see the statistics
     */
    protected function get_teacher_stats(array $steps, context_course $context): ?array {
        global $DB;

        if (!has_capability('report/progress:view', $context, $this->userid)) {
            return null;
        }

        $groupids = 0;
        if (
            groups_get_course_groupmode($this->format->get_course()) == SEPARATEGROUPS
                && !has_capability('moodle/site:accessallgroups', $context, $this->userid)
        ) {
            $groupids = array_keys(groups_get_all_groups($context->instanceid, $this->userid, 0, 'g.id'));
            if (!$groupids) {
                return ['students' => 0, 'rates' => [], 'partrates' => [], 'dropoffs' => [], 'average' => 0, 'awards' => []];
            }
        }
        [$enrolledsql, $enrolledparams] = get_enrolled_sql(
            $context,
            'moodle/course:isincompletionreports',
            $groupids,
            true,
        );
        $modinfo = get_fast_modinfo($context->instanceid);
        $key = $context->instanceid . '_' . $modinfo->get_course()->cacherev . '_'
            . sha1(json_encode([$groupids, array_column($steps, 'id')]));
        $cache = \cache::make('format_waypoint', 'stats');
        $stats = $cache->get($key);
        if ($stats !== false) {
            return $stats;
        }

        $students = (int)$DB->count_records_sql("SELECT COUNT(1) FROM ($enrolledsql) e", $enrolledparams);

        // Tracked activities of each step and part. The activities of a part live in the section of the subsection.
        $required = [];
        $partids = [];
        $sectionsofstep = [];
        $allcmids = [];
        foreach ($steps as $step) {
            $sectionsofstep[$step['id']] = [];
            $section = $modinfo->get_section_info_by_id($step['id']);
            if (!$section) {
                continue;
            }
            foreach (structure::get_step_parts($section) as $part) {
                $partids[] = (int)$part['section']->id;
            }
            foreach (structure::get_trackable_cmids($section) as $cmid) {
                $sectionid = (int)$modinfo->get_cm($cmid)->sectionid;
                $required[$sectionid] = ($required[$sectionid] ?? 0) + 1;
                $sectionsofstep[$step['id']][$sectionid] = $sectionid;
                $allcmids[] = $cmid;
            }
        }

        // Number of learners who completed each step and part, from one row per learner and section.
        $stepcounts = array_fill_keys(array_keys($sectionsofstep), 0);
        $partcounts = array_fill_keys($partids, 0);
        $completions = 0;
        $countlearner = function (array $done) use (&$stepcounts, &$partcounts, $required, $sectionsofstep): void {
            $complete = array_filter($done, fn($count, $sectionid) => $count >= $required[$sectionid], ARRAY_FILTER_USE_BOTH);
            foreach (array_intersect_key($partcounts, $complete) as $partid => $count) {
                $partcounts[$partid] = $count + 1;
            }
            foreach ($sectionsofstep as $stepid => $sectionids) {
                if ($sectionids && !array_diff_key($sectionids, $complete)) {
                    $stepcounts[$stepid]++;
                }
            }
        };
        if ($allcmids && $students > 0) {
            [$insql, $inparams] = $DB->get_in_or_equal($allcmids, SQL_PARAMS_NAMED, 'cm');
            $sql = "SELECT cmc.userid, cm.section, COUNT(1) AS done
                      FROM {course_modules_completion} cmc
                      JOIN {course_modules} cm ON cm.id = cmc.coursemoduleid
                      JOIN ($enrolledsql) e ON e.id = cmc.userid
                     WHERE cmc.coursemoduleid $insql
                       AND cmc.completionstate IN (:complete, :pass)
                  GROUP BY cmc.userid, cm.section
                  ORDER BY cmc.userid";
            $rows = $DB->get_recordset_sql($sql, array_merge($enrolledparams, $inparams, [
                'complete' => COMPLETION_COMPLETE,
                'pass' => COMPLETION_COMPLETE_PASS,
            ]));
            $userid = null;
            $done = [];
            foreach ($rows as $row) {
                if ($userid !== $row->userid) {
                    $countlearner($done);
                    $userid = $row->userid;
                    $done = [];
                }
                $done[(int)$row->section] = (int)$row->done;
                $completions += (int)$row->done;
            }
            $rows->close();
            $countlearner($done);
        }

        $rates = [];
        $partrates = [];
        $dropoffs = [];
        $previous = null;
        foreach ($partcounts as $partid => $count) {
            $partrates[$partid] = $students && isset($required[$partid]) ? (int)round(100 * $count / $students) : null;
        }
        foreach ($stepcounts as $stepid => $count) {
            $rate = $students && $sectionsofstep[$stepid] ? (int)round(100 * $count / $students) : null;
            $rates[$stepid] = $rate;
            if ($rate === null) {
                continue;
            }
            if ($previous !== null && $previous >= 50 && $rate < 50 && ($previous - $rate) >= 30) {
                $dropoffs[] = $stepid;
            }
            $previous = $rate;
        }
        // Average share of the tracked activities completed by the learners.
        $average = $completions ? (int)floor(100 * $completions / ($students * count($allcmids))) : 0;

        $awards = $DB->get_records_sql_menu(
            "SELECT bi.badgeid, COUNT(1)
               FROM {badge_issued} bi
               JOIN {badge} b ON b.id = bi.badgeid
               JOIN ($enrolledsql) e ON e.id = bi.userid
              WHERE b.courseid = :badgecourseid
           GROUP BY bi.badgeid",
            $enrolledparams + ['badgecourseid' => $context->instanceid],
        );

        $stats = [
            'students' => $students,
            'rates' => $rates,
            'partrates' => $partrates,
            'dropoffs' => $dropoffs,
            'average' => $average,
            'awards' => array_map('intval', $awards),
        ];
        $cache->set($key, $stats);
        return $stats;
    }

    /**
     * Language strings used by the component.
     *
     * @return array
     */
    protected function get_strings(): array {
        $strings = [];
        foreach (self::STRINGS as $identifier) {
            $strings['ui:' . $identifier] = get_string('ui:' . $identifier, 'format_waypoint');
        }
        return $strings;
    }
}
