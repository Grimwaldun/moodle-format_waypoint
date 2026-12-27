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

use completion_info;
use format_waypoint\local\badge_manager;
use format_waypoint\output\courseformat\content;

/**
 * Tests of the learning path data.
 *
 * @package    format_waypoint
 * @category   test
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[\PHPUnit\Framework\Attributes\CoversClass(pathway::class)]
#[\PHPUnit\Framework\Attributes\CoversClass(\format_waypoint\local\structure::class)]
#[\PHPUnit\Framework\Attributes\CoversClass(renderer::class)]
#[\PHPUnit\Framework\Attributes\CoversClass(\format_waypoint\local\hook_callbacks::class)]
final class pathway_test extends \advanced_testcase {
    #[\Override]
    public static function setUpBeforeClass(): void {
        global $CFG;
        parent::setUpBeforeClass();
        require_once($CFG->libdir . '/completionlib.php');
    }

    #[\Override]
    protected function setUp(): void {
        parent::setUp();
        $this->resetAfterTest();
        set_config('enablecompletion', 1);
        set_config('enablebadges', 1);
        set_config('badges_allowcoursebadges', 1);
    }

    /**
     * Creates a course: step 1 with two pages, step 2 with one page, step 3 locked behind step 2.
     *
     * @return array the course, the modules by step and the sections
     */
    protected function create_course(): array {
        global $DB;
        $generator = $this->getDataGenerator();
        $course = $generator->create_course(['format' => 'waypoint', 'numsections' => 3, 'enablecompletion' => 1]);
        $cms = [];
        foreach ([1, 1, 2, 3] as $index => $section) {
            $cms[$section][] = $generator->create_module('page', [
                'course' => $course->id,
                'section' => $section,
                'name' => 'Page ' . ($index + 1),
                'completion' => COMPLETION_TRACKING_MANUAL,
            ]);
        }
        $sections = get_fast_modinfo($course)->get_section_info_all();
        $availability = json_encode(\core_availability\tree::get_root_json([
            \availability_completion\condition::get_json($cms[2][0]->cmid, COMPLETION_COMPLETE),
        ]));
        $DB->set_field('course_sections', 'availability', $availability, ['id' => $sections[3]->id]);
        rebuild_course_cache($course->id, true);

        course_get_format($course)->update_section_format_options(['id' => $sections[1]->id, 'estimatedduration' => 30]);
        course_get_format($course)->update_section_format_options(['id' => $sections[2]->id, 'estimatedduration' => 60]);
        return [$course, $cms, $sections];
    }

    /**
     * Marks a module complete for a user.
     *
     * @param \stdClass $course the course
     * @param \stdClass $module the module record from the generator
     * @param int $userid the user id
     */
    protected function complete(\stdClass $course, \stdClass $module, int $userid): void {
        $completion = new completion_info($course);
        $completion->update_state(get_fast_modinfo($course)->get_cm($module->cmid), COMPLETION_COMPLETE, $userid);
    }

    /**
     * Statuses, progress, duration and resume shortcut of a learner.
     */
    public function test_learner_props(): void {
        [$course, $cms, $sections] = $this->create_course();
        (new badge_manager($course->id))->sync();
        $student = $this->getDataGenerator()->create_and_enrol($course, 'student');
        $this->complete($course, $cms[1][0], $student->id);
        $this->complete($course, $cms[1][1], $student->id);
        $this->setUser($student);

        $props = (new pathway(course_get_format($course->id), (int)$student->id))->get_props();

        $this->assertCount(3, $props['steps'], 'The empty general section is not a step');

        // The announcements forum alone does not turn the general section into a step.
        $this->getDataGenerator()->create_module('forum', ['course' => $course->id, 'section' => 0, 'type' => 'news']);
        $props = (new pathway(course_get_format($course->id), (int)$student->id))->get_props();
        $this->assertCount(3, $props['steps']);
        $this->assertSame(['done', 'current', 'locked'], array_column($props['steps'], 'status'));
        $this->assertSame(['completed' => 2, 'total' => 3, 'percentage' => 66], $props['progress']);
        $this->assertSame((int)$sections[1]->id, $props['steps'][0]['id']);
        $this->assertSame(2, $props['steps'][0]['completed']);
        $this->assertSame([], $props['steps'][2]['activities'], 'Locked steps do not list their activities');
        $this->assertStringContainsString('Page 3', $props['steps'][2]['availability']);
        $this->assertStringNotContainsString('<', $props['steps'][2]['availability']);
        $this->assertSame(1, $props['steps'][2]['activitycount'], 'Locked steps still tell how many activities they hold');
        $this->assertTrue($props['learner']);

        $this->assertSame((int)$cms[2][0]->cmid, $props['resume']['cmid']);
        $this->assertSame('Page 3', $props['resume']['name']);
        $this->assertTrue($props['steps'][1]['activities'][0]['next']);
        $this->assertSame(format_time(60 * MINSECS), $props['remaining']);

        $this->assertNull($props['stats'], 'Learners do not see the statistics');
        $this->assertNull($props['focus']);
        $this->assertSame('path', $props['layout']);
        $this->assertArrayHasKey('ui:continue', $props['strings']);
        $this->assertSame(get_string('ui:continue', 'format_waypoint'), $props['strings']['ui:continue']);
        $this->assertSame(badge_manager::COURSE_TYPES, array_column($props['badges'], 'type'));
    }

    /**
     * The resume shortcut can be turned off and the grid layout chosen.
     */
    public function test_course_options(): void {
        [$course] = $this->create_course();
        $student = $this->getDataGenerator()->create_and_enrol($course, 'student');
        course_get_format($course)->update_course_format_options(['showresume' => 0, 'layout' => 'grid', 'focusmode' => 0]);

        $props = (new pathway(course_get_format($course->id), (int)$student->id))->get_props();
        $this->assertNull($props['resume']);
        $this->assertSame('grid', $props['layout']);
        $this->assertFalse($props['focusmode']);
    }

    /**
     * Teachers see the completion rate of each step and the drop-off points.
     */
    public function test_teacher_stats(): void {
        [$course, $cms, $sections] = $this->create_course();
        $generator = $this->getDataGenerator();
        $teacher = $generator->create_and_enrol($course, 'editingteacher');
        $students = [];
        for ($i = 0; $i < 4; $i++) {
            $students[$i] = $generator->create_and_enrol($course, 'student');
            $this->complete($course, $cms[1][0], $students[$i]->id);
            $this->complete($course, $cms[1][1], $students[$i]->id);
        }
        // Only one learner out of four completes step 2.
        $this->complete($course, $cms[2][0], $students[0]->id);
        $this->setUser($teacher);

        $props = (new pathway(course_get_format($course->id), (int)$teacher->id))->get_props();
        // Nine completions out of sixteen possible ones.
        $this->assertSame(['students' => 4, 'average' => 56], $props['stats']);
        $this->assertFalse($props['learner']);
        $this->assertNull($props['resume'], 'Teachers have no progress of their own');
        $this->assertNotContains('current', array_column($props['steps'], 'status'));
        $this->assertSame([100, 25, 0], array_column($props['steps'], 'completionrate'));
        $this->assertSame([false, true, false], array_column($props['steps'], 'dropoff'));
    }

    /**
     * The focus mode targets one step.
     */
    public function test_focus_mode(): void {
        [$course, , $sections] = $this->create_course();
        $student = $this->getDataGenerator()->create_and_enrol($course, 'student');
        $this->setUser($student);
        $format = course_get_format($course->id);

        $pathway = new pathway($format, (int)$student->id, (int)$sections[2]->id);
        $props = $pathway->get_props();
        $this->assertSame((int)$sections[2]->id, $props['focus']['sectionid']);

        global $PAGE;
        $data = $pathway->export_for_template($PAGE->get_renderer('format_waypoint'));
        $this->assertTrue($data['focus']);
        $this->assertSame((int)$sections[2]->id, $data['focusstep']['id']);
    }

    /**
     * Activities of a subsection belong to the step holding the subsection.
     */
    public function test_subsections(): void {
        global $CFG;
        if (!file_exists($CFG->dirroot . '/mod/subsection/version.php')) {
            $this->markTestSkipped('Subsections are not installed');
        }
        \core\plugininfo\mod::enable_plugin('subsection', 1);
        $generator = $this->getDataGenerator();
        $course = $generator->create_course(['format' => 'waypoint', 'numsections' => 1, 'enablecompletion' => 1]);
        $subsection = $generator->create_module('subsection', ['course' => $course->id, 'section' => 1]);
        $delegated = get_fast_modinfo($course)->get_cm($subsection->cmid)->get_delegated_section_info();
        $generator->create_module('page', [
            'course' => $course->id,
            'section' => $delegated->sectionnum,
            'name' => 'Inside',
            'completion' => COMPLETION_TRACKING_MANUAL,
        ]);
        $student = $generator->create_and_enrol($course, 'student');

        $props = (new pathway(course_get_format($course->id), (int)$student->id))->get_props();
        $this->assertCount(1, $props['steps']);
        $this->assertSame(['Inside'], array_column($props['steps'][0]['activities'], 'name'));
        $this->assertSame(1, $props['steps'][0]['total']);
    }

    /**
     * The template renders the mount point and a server-side version for browsers without JavaScript.
     */
    public function test_rendering(): void {
        global $PAGE;
        [$course] = $this->create_course();
        $student = $this->getDataGenerator()->create_and_enrol($course, 'student');
        $this->setUser($student);
        $PAGE->set_url('/course/view.php', ['id' => $course->id]);
        $PAGE->set_course($course);

        $renderer = $PAGE->get_renderer('format_waypoint');
        $html = $renderer->render(new pathway(course_get_format($course->id), (int)$student->id));

        $this->assertStringContainsString('data-react-component="' . pathway::COMPONENT . '"', $html);
        $this->assertStringContainsString('data-react-props="', $html);
        $this->assertStringContainsString('--waypoint-accent: #4338CA', $html);
        $this->assertStringContainsString('data-region="waypoint-step"', $html);
        $this->assertStringContainsString('Page 1', $html);
    }

    /**
     * On the learning path, the secondary navigation moves from the theme to below the hero.
     */
    public function test_secondary_navigation(): void {
        global $PAGE;
        [$course, , $sections] = $this->create_course();
        $student = $this->getDataGenerator()->create_and_enrol($course, 'student');
        $this->setUser($student);
        $PAGE = new \moodle_page();
        $PAGE->set_url('/course/view.php', ['id' => $course->id]);
        $PAGE->set_course($course);
        $PAGE->set_pagetype('course-view-waypoint');

        $renderer = $PAGE->get_renderer('format_waypoint');
        $this->assertTrue(\format_waypoint\local\hook_callbacks::is_pathway_page($PAGE));
        \format_waypoint\local\hook_callbacks::before_http_headers(new \core\hook\output\before_http_headers($renderer));
        $this->assertFalse($PAGE->has_secondary_navigation());
        $this->assertStringContainsString(\format_waypoint\local\hook_callbacks::BODY_CLASS, $PAGE->bodyclasses);

        $html = $renderer->render(new content(course_get_format($course->id)));
        $props = json_decode(html_entity_decode(
            preg_replace('/.*data-react-props="([^"]*)".*/s', '$1', $html),
            ENT_QUOTES,
        ), true);
        $this->assertSame('coursehome', $props['secondarynav']['items'][0]['key']);
        $this->assertStringContainsString('waypoint-secondary-navigation', $html);

        // The focus mode keeps no secondary navigation.
        $data = (new pathway(course_get_format($course->id), (int)$student->id, (int)$sections[2]->id, ['reactprops' => '{}']))
            ->export_for_template($renderer);
        $this->assertNull(json_decode($data['props'], true)['secondarynav']);
        $this->assertNull($data['secondarynavfallback']);
    }

    /**
     * The theme keeps the secondary navigation and the context header while editing.
     */
    public function test_secondary_navigation_editing(): void {
        global $PAGE, $USER;
        [$course] = $this->create_course();
        $this->setAdminUser();
        $USER->editing = 1;
        $PAGE->set_url('/course/view.php', ['id' => $course->id]);
        $PAGE->set_course($course);
        $PAGE->set_pagetype('course-view-waypoint');

        $this->assertFalse(\format_waypoint\local\hook_callbacks::is_pathway_page($PAGE));
        \format_waypoint\local\hook_callbacks::before_http_headers(
            new \core\hook\output\before_http_headers($PAGE->get_renderer('format_waypoint')),
        );
        $this->assertTrue($PAGE->has_secondary_navigation());
    }

    /**
     * With separate groups, teachers only see the statistics of the learners of their groups.
     */
    public function test_stats_follow_the_separate_groups(): void {
        global $DB;
        $generator = $this->getDataGenerator();
        [$course, $cms] = $this->create_course();
        $DB->set_field('course', 'groupmode', SEPARATEGROUPS, ['id' => $course->id]);
        rebuild_course_cache($course->id, true);
        $groups = [
            $generator->create_group(['courseid' => $course->id]),
            $generator->create_group(['courseid' => $course->id]),
        ];
        foreach ([0, 1, 1, 1] as $index => $group) {
            $student = $generator->create_and_enrol($course, 'student');
            groups_add_member($groups[$group], $student);
            if ($index === 0) {
                $this->complete($course, $cms[1][0], $student->id);
                $this->complete($course, $cms[1][1], $student->id);
            }
        }
        (new badge_manager($course->id))->sync();

        $teacher = $generator->create_and_enrol($course, 'teacher');
        $this->setUser($teacher);
        $props = $this->props($course, $teacher);
        $this->assertSame(['students' => 0, 'average' => 0], $props['stats'], 'A teacher without a group sees nobody');
        $this->assertSame([0, 0, 0], array_column($props['badges'], 'issuedcount'));

        groups_add_member($groups[0], $teacher);
        $props = $this->props($course, $teacher);
        $this->assertSame(1, $props['stats']['students']);
        $this->assertSame(100, $props['steps'][0]['completionrate']);
        $this->assertSame([1, 0, 0], array_column($props['badges'], 'issuedcount'));

        $other = $generator->create_and_enrol($course, 'teacher');
        groups_add_member($groups[1], $other);
        $this->setUser($other);
        $props = $this->props($course, $other);
        $this->assertSame(3, $props['stats']['students']);
        $this->assertSame(0, $props['steps'][0]['completionrate']);
        $this->assertSame([0, 0, 0], array_column($props['badges'], 'issuedcount'));

        // Editing teachers can access all groups.
        $editor = $generator->create_and_enrol($course, 'editingteacher');
        $this->setUser($editor);
        $this->assertSame(4, $this->props($course, $editor)['stats']['students']);
    }

    /**
     * Learners are not told how many users earned each badge.
     */
    public function test_learners_do_not_get_the_badge_counts(): void {
        [$course] = $this->create_course();
        (new badge_manager($course->id))->sync();
        $student = $this->getDataGenerator()->create_and_enrol($course, 'student');
        $this->setUser($student);
        $this->assertSame([null, null, null], array_column($this->props($course, $student)['badges'], 'issuedcount'));
    }

    /**
     * Computes the props of a user.
     *
     * @param \stdClass $course the course
     * @param \stdClass $user the user
     * @param int|null $sectionid the step shown in focus mode
     * @return array
     */
    protected function props(\stdClass $course, \stdClass $user, ?int $sectionid = null): array {
        return (new pathway(course_get_format($course->id), (int)$user->id, $sectionid))->get_props();
    }

    /**
     * Names are sent as plain text: React and Mustache escape them.
     */
    public function test_names_are_plain_text(): void {
        global $PAGE;
        $generator = $this->getDataGenerator();
        $course = $generator->create_course(['format' => 'waypoint', 'numsections' => 1, 'enablecompletion' => 1,
            'fullname' => 'R&D < <b>Labs</b>']);
        $generator->create_module('page', ['course' => $course->id, 'section' => 1, 'name' => 'Q&A',
            'completion' => COMPLETION_TRACKING_MANUAL]);
        course_update_section($course, get_fast_modinfo($course)->get_section_info(1), ['name' => 'Sales & marketing']);
        $student = $generator->create_and_enrol($course, 'student');
        $this->setUser($student);

        $props = $this->props($course, $student);
        $this->assertStringStartsWith('R&D <', $props['coursename']);
        $this->assertStringNotContainsString('&lt;', $props['coursename']);
        $this->assertStringNotContainsString('<b>', $props['coursename']);
        $this->assertSame('Sales & marketing', $props['steps'][0]['name']);
        $this->assertSame('Q&A', $props['steps'][0]['activities'][0]['name']);
        $this->assertSame('Q&A', $props['resume']['name']);

        $PAGE->set_url('/course/view.php', ['id' => $course->id]);
        $html = $PAGE->get_renderer('format_waypoint')->render(new pathway(course_get_format($course->id), (int)$student->id));
        $this->assertStringContainsString('waypoint-step-name">Sales &amp; marketing<', $html);
    }

    /**
     * Texts, descriptions and step summaries are shown, and texts tracked manually can be completed.
     */
    public function test_texts_and_summaries(): void {
        $generator = $this->getDataGenerator();
        $course = $generator->create_course(['format' => 'waypoint', 'numsections' => 2, 'enablecompletion' => 1]);
        $generator->create_module('label', ['course' => $course->id, 'section' => 1, 'intro' => '<p>Read <em>this</em></p>']);
        $tracked = $generator->create_module('label', ['course' => $course->id, 'section' => 1, 'intro' => 'Tick me',
            'completion' => COMPLETION_TRACKING_MANUAL]);
        $generator->create_module('page', ['course' => $course->id, 'section' => 1, 'name' => 'Page', 'intro' => 'About the page',
            'showdescription' => 1]);
        $section = get_fast_modinfo($course)->get_section_info(1);
        course_update_section($course, $section, ['summary' => '<p>Goals of the step</p>', 'summaryformat' => FORMAT_HTML]);
        $student = $generator->create_and_enrol($course, 'student');
        $this->setUser($student);

        $props = $this->props($course, $student);
        $step = $props['steps'][0];
        $this->assertStringContainsString('Goals of the step', $step['summary']);
        $this->assertStringContainsString('Read <em>this</em>', $step['activities'][0]['content']);
        $this->assertSame([false, true, false], array_column($step['activities'], 'manual'));
        $this->assertStringContainsString('About the page', $step['activities'][2]['content']);
        $this->assertSame(2, $step['activitycount'], 'Texts that are not tracked are not activities to do');

        // The text to tick is the next thing to do, on the page of its step.
        $this->assertSame((int)$tracked->cmid, $props['resume']['cmid']);
        $this->assertSame($step['focusurl'], $props['resume']['url']);
    }

    /**
     * Manual completion is not offered to the users who are not tracked.
     */
    public function test_manual_completion_is_for_learners(): void {
        [$course] = $this->create_course();
        $teacher = $this->getDataGenerator()->create_and_enrol($course, 'editingteacher');
        $this->setUser($teacher);
        $this->assertSame([false, false], array_column($this->props($course, $teacher)['steps'][0]['activities'], 'manual'));
    }

    /**
     * A restricted activity tells why, and does not reveal its content.
     */
    public function test_restricted_activity(): void {
        [$course, $cms] = $this->create_course();
        $availability = json_encode(\core_availability\tree::get_root_json([
            \availability_completion\condition::get_json($cms[1][0]->cmid, COMPLETION_COMPLETE),
        ]));
        $this->getDataGenerator()->create_module('page', ['course' => $course->id, 'section' => 1, 'name' => 'Later',
            'intro' => 'Secret description', 'showdescription' => 1, 'availability' => $availability]);
        $student = $this->getDataGenerator()->create_and_enrol($course, 'student');
        $this->setUser($student);
        $activity = $this->props($course, $student)['steps'][0]['activities'][2];
        $this->assertFalse($activity['available']);
        $this->assertStringContainsString('Page 1', $activity['availability']);
        $this->assertSame('', $activity['content']);
    }

    /**
     * The general section has its own page, and is presented on the path when it is not a step.
     */
    public function test_general_section(): void {
        global $PAGE;
        [$course] = $this->create_course();
        $student = $this->getDataGenerator()->create_and_enrol($course, 'student');
        $this->setUser($student);
        $this->assertNull($this->props($course, $student)['general'], 'Nothing to present');

        $this->getDataGenerator()->create_module('forum', ['course' => $course->id, 'section' => 0, 'name' => 'News']);
        $this->getDataGenerator()->create_module('label', ['course' => $course->id, 'section' => 0, 'intro' => 'Welcome!']);
        $general = (int)get_fast_modinfo($course)->get_section_info(0)->id;

        $props = $this->props($course, $student);
        $this->assertCount(3, $props['steps']);
        $this->assertSame($general, $props['general']['id']);
        $this->assertSame('News', $props['general']['activities'][0]['name']);
        $this->assertStringContainsString('Welcome!', $props['general']['activities'][1]['content']);

        $props = $this->props($course, $student, $general);
        $this->assertSame($general, $props['focus']['sectionid']);
        $this->assertSame($general, $props['steps'][0]['id']);
        $this->assertCount(2, $props['steps'][0]['activities']);

        $PAGE->set_url('/course/view.php', ['id' => $course->id]);
        $html = $PAGE->get_renderer('format_waypoint')->render(new pathway(course_get_format($course->id), (int)$student->id));
        $this->assertStringContainsString('data-region="waypoint-general"', $html);
        $this->assertMatchesRegularExpression('/<div class="waypoint-content">.*Welcome!/', $html);
    }

    /**
     * The number of database reads does not depend on the number of steps.
     */
    public function test_reads_do_not_grow_with_the_course(): void {
        global $DB;
        $generator = $this->getDataGenerator();
        $reads = [];
        // The first course only fills the static caches of Moodle.
        foreach ([2, 2, 12] as $steps) {
            $this->setAdminUser();
            $course = $generator->create_course(['format' => 'waypoint', 'numsections' => $steps, 'enablecompletion' => 1,
                'stepbadges' => 1]);
            for ($i = 1; $i <= $steps; $i++) {
                $generator->create_module('page', ['course' => $course->id, 'section' => $i,
                    'completion' => COMPLETION_TRACKING_MANUAL]);
                $section = get_fast_modinfo($course)->get_section_info($i);
                course_update_section($course, $section, ['stepbadge' => 1, 'estimatedduration' => 5]);
            }
            foreach (['student', 'editingteacher'] as $role) {
                $user = $generator->create_and_enrol($course, $role);
                $this->setUser($user);
                \core_courseformat\base::reset_course_cache($course->id);
                // Start like a new request to course/view.php.
                \context_course::instance($course->id)->reload_if_dirty();
                \context_helper::reset_caches();
                \context_helper::preload_course($course->id);
                get_fast_modinfo($course);
                $before = $DB->perf_get_reads();
                $this->props($course, $user);
                $reads[$role][] = $DB->perf_get_reads() - $before;
            }
        }
        $this->assertSame($reads['student'][1], $reads['student'][2]);
        $this->assertSame($reads['editingteacher'][1], $reads['editingteacher'][2]);
    }

    /**
     * The statistics are kept for a while, and computed again when the course changes.
     */
    public function test_stats_are_cached(): void {
        [$course, $cms] = $this->create_course();
        $student = $this->getDataGenerator()->create_and_enrol($course, 'student');
        $teacher = $this->getDataGenerator()->create_and_enrol($course, 'editingteacher');
        $this->setUser($teacher);
        $this->assertSame(0, $this->props($course, $teacher)['steps'][1]['completionrate']);

        $this->complete($course, $cms[2][0], $student->id);
        $this->assertSame(0, $this->props($course, $teacher)['steps'][1]['completionrate']);

        rebuild_course_cache($course->id);
        $this->assertSame(100, $this->props($course, $teacher)['steps'][1]['completionrate']);
    }
}
