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
use core_badges\badge;
use format_waypoint\local\badge_manager;
use format_waypoint\local\structure;

/**
 * Tests of the parts of the steps, that is the subsections.
 *
 * @package    format_waypoint
 * @category   test
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[\PHPUnit\Framework\Attributes\CoversClass(pathway::class)]
#[\PHPUnit\Framework\Attributes\CoversClass(structure::class)]
#[\PHPUnit\Framework\Attributes\CoversClass(badge_manager::class)]
final class subsections_test extends \advanced_testcase {
    #[\Override]
    public static function setUpBeforeClass(): void {
        global $CFG;
        parent::setUpBeforeClass();
        require_once($CFG->libdir . '/completionlib.php');
        require_once($CFG->libdir . '/badgeslib.php');
    }

    #[\Override]
    protected function setUp(): void {
        global $CFG;
        parent::setUp();
        if (!file_exists($CFG->dirroot . '/mod/subsection/version.php')) {
            $this->markTestSkipped('Subsections are not installed');
        }
        $this->resetAfterTest();
        $this->setAdminUser();
        set_config('enablecompletion', 1);
        set_config('enablebadges', 1);
        set_config('badges_allowcoursebadges', 1);
        \core\plugininfo\mod::enable_plugin('subsection', 1);
    }

    /**
     * Creates a subsection in a section of a course.
     *
     * @param \stdClass $course the course
     * @param int $section the section number
     * @param string $name the subsection name
     * @param array $pages names of the pages to add to the subsection
     * @return array the subsection module record, its delegated section and its pages
     */
    protected function create_part(\stdClass $course, int $section, string $name, array $pages): array {
        $generator = $this->getDataGenerator();
        $subsection = $generator->create_module('subsection', ['course' => $course->id, 'section' => $section, 'name' => $name]);
        $delegated = get_fast_modinfo($course)->get_cm($subsection->cmid)->get_delegated_section_info();
        $records = [];
        foreach ($pages as $page) {
            $records[] = $generator->create_module('page', [
                'course' => $course->id,
                'section' => $delegated->sectionnum,
                'name' => $page,
                'completion' => COMPLETION_TRACKING_MANUAL,
            ]);
        }
        return [$subsection, $delegated, $records];
    }

    /**
     * Course: step 1 holds a page, part A (two pages), part B locked behind part A (one page),
     * a hidden part and an empty part.
     *
     * @return array the course, the direct page, then each part as returned by create_part()
     */
    protected function create_course(): array {
        global $DB;
        $generator = $this->getDataGenerator();
        $course = $generator->create_course(['format' => 'waypoint', 'numsections' => 2, 'enablecompletion' => 1]);
        $intro = $generator->create_module('page', [
            'course' => $course->id,
            'section' => 1,
            'name' => 'Introduction',
            'completion' => COMPLETION_TRACKING_MANUAL,
        ]);
        $parta = $this->create_part($course, 1, 'Part A', ['A1', 'A2']);
        $partb = $this->create_part($course, 1, 'Part B', ['B1']);
        $hidden = $this->create_part($course, 1, 'Hidden part', ['H1']);
        $empty = $this->create_part($course, 1, 'Empty part', []);
        $generator->create_module('page', ['course' => $course->id, 'section' => 2, 'name' => 'Next step page',
            'completion' => COMPLETION_TRACKING_MANUAL]);

        $availability = json_encode(\core_availability\tree::get_root_json([
            \availability_completion\condition::get_json($parta[2][1]->cmid, COMPLETION_COMPLETE),
        ]));
        $DB->set_field('course_sections', 'availability', $availability, ['id' => $partb[1]->id]);
        set_coursemodule_visible($hidden[0]->cmid, 0);
        rebuild_course_cache($course->id, true);
        return [$course, $intro, $parta, $partb, $hidden, $empty];
    }

    /**
     * Marks modules complete for a user.
     *
     * @param \stdClass $course the course
     * @param array $modules module records from the generator
     * @param int $userid the user id
     */
    protected function complete(\stdClass $course, array $modules, int $userid): void {
        $completion = new completion_info($course);
        foreach ($modules as $module) {
            $completion->update_state(get_fast_modinfo($course)->get_cm($module->cmid), COMPLETION_COMPLETE, $userid);
        }
    }

    /**
     * Visible subsections become the parts of their step, with their own state and progress.
     */
    public function test_parts_of_a_step(): void {
        [$course, $intro, $parta, $partb] = $this->create_course();
        $student = $this->getDataGenerator()->create_and_enrol($course, 'student');
        $this->complete($course, [$intro, $parta[2][0]], $student->id);
        $this->setUser($student);

        $props = (new pathway(course_get_format($course->id), (int)$student->id))->get_props();
        $step = $props['steps'][0];

        $this->assertSame(['Part A', 'Part B'], array_column($step['parts'], 'name'), 'Hidden and empty parts are left out');
        [$a, $b] = $step['parts'];
        $this->assertSame((int)$parta[1]->id, $a['id']);
        $this->assertSame((int)$parta[0]->cmid, $a['cmid']);
        $this->assertSame(['current', 1, 2, 50], [$a['status'], $a['completed'], $a['total'], $a['percentage']]);
        $this->assertSame('locked', $b['status']);
        $this->assertStringContainsString('A2', $b['availability']);
        $this->assertSame(1, $b['activitycount']);

        $this->assertSame(['Introduction', 'A1', 'A2'], array_column($step['activities'], 'name'));
        $this->assertSame([0, (int)$parta[1]->id, (int)$parta[1]->id], array_column($step['activities'], 'partid'));
        $this->assertSame(4, $step['activitycount'], 'The locked part still counts its activities');
        $this->assertSame([2, 3], [$step['completed'], $step['total']]);

        $this->assertSame('A2', $props['resume']['name']);
        $this->assertSame('Part A', $props['resume']['partname']);
        $this->assertSame('groups', $props['subsections']);
    }

    /**
     * A step is not done while one of its parts is still locked.
     */
    public function test_step_with_a_locked_part_is_not_done(): void {
        global $DB;
        [$course, $intro, $parta, $partb] = $this->create_course();
        // Part B now waits for the next step, which the learner has not done.
        $nextpage = $DB->get_record('course_modules', ['course' => $course->id, 'section' => get_fast_modinfo($course)
            ->get_section_info(2)->id]);
        $availability = json_encode(\core_availability\tree::get_root_json([
            \availability_completion\condition::get_json($nextpage->id, COMPLETION_COMPLETE),
        ]));
        $DB->set_field('course_sections', 'availability', $availability, ['id' => $partb[1]->id]);
        rebuild_course_cache($course->id, true);

        $student = $this->getDataGenerator()->create_and_enrol($course, 'student');
        $this->complete($course, array_merge([$intro], $parta[2]), $student->id);

        $props = (new pathway(course_get_format($course->id), (int)$student->id))->get_props();
        $this->assertSame('done', $props['steps'][0]['parts'][0]['status']);
        $this->assertNotSame('done', $props['steps'][0]['status']);
    }

    /**
     * The display option is stored, checked and sent to the interface.
     */
    public function test_display_option(): void {
        [$course] = $this->create_course();
        $format = course_get_format($course);

        $format->update_course_format_options(['subsectiondisplay' => 'steps']);
        $this->assertSame('steps', course_get_format($course->id)->get_format_options()['subsectiondisplay']);
        $props = (new pathway(course_get_format($course->id), (int)get_admin()->id))->get_props();
        $this->assertSame('steps', $props['subsections']);

        $format->update_course_format_options(['subsectiondisplay' => 'spiral']);
        $this->assertSame('groups', course_get_format($course->id)->get_format_options()['subsectiondisplay']);
    }

    /**
     * Without JavaScript, the activities are grouped by part, or listed together when the parts are merged.
     */
    public function test_server_side_groups(): void {
        global $PAGE;
        [$course] = $this->create_course();
        $student = $this->getDataGenerator()->create_and_enrol($course, 'student');
        $this->setUser($student);
        $PAGE->set_url('/course/view.php', ['id' => $course->id]);
        $renderer = $PAGE->get_renderer('format_waypoint');

        $data = (new pathway(course_get_format($course->id), (int)$student->id))->export_for_template($renderer);
        $groups = $data['data']['steps'][0]['groups'];
        $this->assertSame(['', 'Part A', 'Part B'], array_column($groups, 'partname'));
        $this->assertSame([], $groups[2]['activities']);
        $this->assertStringContainsString('A2', $groups[2]['partlock']);

        $html = $renderer->render(new pathway(course_get_format($course->id), (int)$student->id));
        $this->assertStringContainsString('waypoint-part-name">Part A<', $html);

        course_get_format($course)->update_course_format_options(['subsectiondisplay' => 'merged']);
        $data = (new pathway(course_get_format($course->id), (int)$student->id))->export_for_template($renderer);
        $this->assertCount(1, $data['data']['steps'][0]['groups']);
        $this->assertSame('', $data['data']['steps'][0]['groups'][0]['partname']);
    }

    /**
     * Teachers see the completion rate of each part.
     */
    public function test_part_rates(): void {
        [$course, $intro, $parta] = $this->create_course();
        $generator = $this->getDataGenerator();
        $teacher = $generator->create_and_enrol($course, 'editingteacher');
        foreach ([0, 1, 2, 3] as $i) {
            $student = $generator->create_and_enrol($course, 'student');
            $this->complete($course, $i === 0 ? $parta[2] : [$parta[2][0]], $student->id);
        }
        $this->setUser($teacher);

        $props = (new pathway(course_get_format($course->id), (int)$teacher->id))->get_props();
        $parts = array_column($props['steps'][0]['parts'], null, 'name');
        $this->assertSame(25, $parts['Part A']['completionrate']);
        $this->assertSame(0, $parts['Part B']['completionrate']);
    }

    /**
     * Part badges follow the visible subsections that track completion.
     */
    public function test_part_badges(): void {
        global $DB;
        [$course, $intro, $parta, $partb, $hidden] = $this->create_course();
        $format = course_get_format($course);
        $this->assertFalse($DB->record_exists('format_waypoint_badges', ['courseid' => $course->id, 'badgetype' => 'part']));

        $format->update_course_format_options(['partbadges' => 1]);
        $mappings = $DB->get_records(
            'format_waypoint_badges',
            ['courseid' => $course->id, 'badgetype' => 'part'],
            '',
            'sectionid, badgeid',
        );
        $this->assertEqualsCanonicalizing([(int)$parta[1]->id, (int)$partb[1]->id], array_map('intval', array_keys($mappings)));

        $badge = new badge($mappings[$parta[1]->id]->badgeid);
        $this->assertSame(get_string('badgedefaultname_part', 'format_waypoint', 'Part A'), $badge->name);
        $cmids = array_map('intval', array_keys($badge->get_criteria()[BADGE_CRITERIA_TYPE_ACTIVITY]->params));
        sort($cmids);
        $this->assertSame([(int)$parta[2][0]->cmid, (int)$parta[2][1]->cmid], $cmids);

        // The learner gets the badge of part A, and sees it on the part.
        $student = $this->getDataGenerator()->create_and_enrol($course, 'student');
        $this->complete($course, $parta[2], $student->id);
        $this->assertTrue($badge->is_issued($student->id));
        $props = (new pathway(course_get_format($course->id), (int)$student->id))->get_props();
        $this->assertTrue($props['steps'][0]['parts'][0]['badge']['issued']);
        $this->assertContains('part', array_column($props['badges'], 'type'));

        $format->update_course_format_options(['partbadges' => 0]);
        $this->assertFalse((new badge($mappings[$parta[1]->id]->badgeid))->is_active());
    }

    /**
     * The structure helper lists the parts in course order with their modules.
     */
    public function test_structure_parts(): void {
        [$course, , $parta] = $this->create_course();
        $section = get_fast_modinfo($course)->get_section_info(1);
        $parts = structure::get_step_parts($section);
        $this->assertSame(['Part A', 'Part B', 'Hidden part', 'Empty part'], array_map(fn($part) => $part['cm']->name, $parts));
        $this->assertSame(
            [(int)$parta[2][0]->cmid, (int)$parta[2][1]->cmid],
            structure::get_part_trackable_cmids($parts[0]),
        );
        $this->assertSame([], structure::get_part_trackable_cmids($parts[3]));
    }

    /**
     * The page of a subsection opens its step on that part.
     */
    public function test_focus_on_a_subsection(): void {
        [$course, , $parta] = $this->create_course();
        $student = $this->getDataGenerator()->create_and_enrol($course, 'student');
        $this->setUser($student);
        $props = (new pathway(course_get_format($course->id), (int)$student->id, (int)$parta[1]->id))->get_props();
        $step = (int)get_fast_modinfo($course)->get_section_info(1)->id;
        $this->assertSame($step, $props['focus']['sectionid']);
        $this->assertSame((int)$parta[1]->id, $props['focus']['partid']);

        $props = (new pathway(course_get_format($course->id), (int)$student->id, $step))->get_props();
        $this->assertSame(0, $props['focus']['partid']);
    }
}
