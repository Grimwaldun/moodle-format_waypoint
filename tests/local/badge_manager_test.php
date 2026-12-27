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

namespace format_waypoint\local;

use completion_info;
use core_badges\badge;
use format_waypoint\task\sync_badges;
use stdClass;

/**
 * Tests of the built-in badges.
 *
 * @package    format_waypoint
 * @category   test
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[\PHPUnit\Framework\Attributes\CoversClass(badge_manager::class)]
#[\PHPUnit\Framework\Attributes\CoversClass(sync_badges::class)]
#[\PHPUnit\Framework\Attributes\CoversClass(\format_waypoint\observer::class)]
final class badge_manager_test extends \advanced_testcase {
    #[\Override]
    public static function setUpBeforeClass(): void {
        global $CFG;
        parent::setUpBeforeClass();
        require_once($CFG->libdir . '/badgeslib.php');
        require_once($CFG->libdir . '/completionlib.php');
    }

    #[\Override]
    protected function setUp(): void {
        parent::setUp();
        $this->resetAfterTest();
        $this->setAdminUser();
        set_config('enablebadges', 1);
        set_config('badges_allowcoursebadges', 1);
        set_config('enablecompletion', 1);
    }

    /**
     * Creates a course with three steps of tracked activities.
     *
     * @param array $options extra course options
     * @return array the course and the activities, indexed by step number
     */
    protected function create_course(array $options = []): array {
        $generator = $this->getDataGenerator();
        $course = $generator->create_course(array_merge([
            'format' => 'waypoint',
            'numsections' => 3,
            'enablecompletion' => 1,
        ], $options));
        $cms = [];
        foreach ([1, 1, 2, 2, 3] as $index => $section) {
            $cms[$section][] = $generator->create_module('page', [
                'course' => $course->id,
                'section' => $section,
                'name' => 'Page ' . $index,
                'completion' => COMPLETION_TRACKING_MANUAL,
            ]);
        }
        // Not tracked: never part of a criterion.
        $generator->create_module('page', ['course' => $course->id, 'section' => 1, 'completion' => COMPLETION_TRACKING_NONE]);
        return [$course, $cms];
    }

    /**
     * Mapping of a badge type.
     *
     * @param int $courseid the course id
     * @param string $type the badge type
     * @param int $sectionid the section id
     * @return stdClass|false
     */
    protected function get_mapping(int $courseid, string $type, int $sectionid = 0): stdClass|false {
        global $DB;
        return $DB->get_record('format_waypoint_badges', [
            'courseid' => $courseid,
            'badgetype' => $type,
            'sectionid' => $sectionid,
        ]);
    }

    /**
     * Course module ids required by a badge.
     *
     * @param int $badgeid the badge id
     * @return int[]
     */
    protected function get_criteria_cmids(int $badgeid): array {
        $badge = new badge($badgeid);
        $ids = array_map('intval', array_keys($badge->get_criteria()[BADGE_CRITERIA_TYPE_ACTIVITY]->params));
        sort($ids);
        return $ids;
    }

    /**
     * Ids of a list of modules.
     *
     * @param stdClass[] $cms the modules
     * @return int[]
     */
    protected function ids(array $cms): array {
        $ids = array_map(fn($cm) => (int)$cm->cmid, $cms);
        sort($ids);
        return $ids;
    }

    /**
     * The three course badges are created, enabled and follow the steps.
     */
    public function test_sync_creates_course_badges(): void {
        [$course, $cms] = $this->create_course();
        (new badge_manager($course->id))->sync();

        foreach (badge_manager::COURSE_TYPES as $type) {
            $mapping = $this->get_mapping($course->id, $type);
            $this->assertNotFalse($mapping, "Badge $type is created");
            $badge = new badge($mapping->badgeid);
            $this->assertTrue($badge->is_active());
            $this->assertEquals(BADGE_TYPE_COURSE, $badge->type);
            $this->assertEquals($course->id, $badge->courseid);
            $images = get_file_storage()->get_area_files($badge->get_context()->id, 'badges', 'badgeimage', $badge->id);
            $this->assertNotEmpty($images);
        }

        $this->assertSame($this->ids($cms[1]), $this->get_criteria_cmids($this->get_mapping($course->id, 'firststep')->badgeid));
        // Three steps: the first half is the first two steps.
        $this->assertSame(
            $this->ids(array_merge($cms[1], $cms[2])),
            $this->get_criteria_cmids($this->get_mapping($course->id, 'halfway')->badgeid),
        );
        $this->assertSame(
            $this->ids(array_merge($cms[1], $cms[2], $cms[3])),
            $this->get_criteria_cmids($this->get_mapping($course->id, 'finisher')->badgeid),
        );
        $this->assertEquals(
            get_string('badgedefaultname_firststep', 'format_waypoint'),
            (new badge($this->get_mapping($course->id, 'firststep')->badgeid))->name,
        );
    }

    /**
     * Synchronising twice does not duplicate anything.
     */
    public function test_sync_is_idempotent(): void {
        global $DB;
        [$course] = $this->create_course();
        $manager = new badge_manager($course->id);
        $manager->sync();
        $manager->sync();
        $this->assertEquals(3, $DB->count_records('format_waypoint_badges', ['courseid' => $course->id]));
        $this->assertEquals(3, $DB->count_records('badge', ['courseid' => $course->id]));
    }

    /**
     * Course options rename, disable and enable the badges.
     */
    public function test_course_options(): void {
        [$course] = $this->create_course();
        (new badge_manager($course->id))->sync();
        $format = course_get_format($course);
        $format->update_course_format_options(['badgehalfway' => 0, 'badgefirststepname' => 'Bon départ']);

        $halfway = new badge($this->get_mapping($course->id, 'halfway')->badgeid);
        $this->assertFalse($halfway->is_active());
        $firststep = new badge($this->get_mapping($course->id, 'firststep')->badgeid);
        $this->assertEquals('Bon départ', $firststep->name);
        $this->assertTrue($firststep->is_active());

        $format->update_course_format_options(['badgesenabled' => 0]);
        foreach (badge_manager::COURSE_TYPES as $type) {
            $this->assertFalse((new badge($this->get_mapping($course->id, $type)->badgeid))->is_active());
        }

        $format->update_course_format_options(['badgesenabled' => 1, 'badgehalfway' => 1]);
        foreach (badge_manager::COURSE_TYPES as $type) {
            $this->assertTrue((new badge($this->get_mapping($course->id, $type)->badgeid))->is_active());
        }
    }

    /**
     * A course with a single step gets no halfway badge, and no badge at all without tracked activities.
     */
    public function test_small_courses(): void {
        $generator = $this->getDataGenerator();
        $course = $generator->create_course(['format' => 'waypoint', 'numsections' => 1, 'enablecompletion' => 1]);
        (new badge_manager($course->id))->sync();
        $this->assertFalse($this->get_mapping($course->id, 'firststep'));

        $generator->create_module('page', ['course' => $course->id, 'section' => 1, 'completion' => COMPLETION_TRACKING_MANUAL]);
        (new badge_manager($course->id))->sync();
        $this->assertNotFalse($this->get_mapping($course->id, 'firststep'));
        $this->assertNotFalse($this->get_mapping($course->id, 'finisher'));
        $this->assertFalse($this->get_mapping($course->id, 'halfway'));
    }

    /**
     * Step badges are only created for the steps that ask for one, when the course allows them.
     */
    public function test_step_badges(): void {
        [$course, $cms] = $this->create_course();
        $format = course_get_format($course);
        $section = get_fast_modinfo($course)->get_section_info(2);

        $format->update_section_format_options(['id' => $section->id, 'stepbadge' => 1]);
        $this->assertFalse($this->get_mapping($course->id, 'step', $section->id), 'Step badges are off in the course');

        $format->update_course_format_options(['stepbadges' => 1]);
        $mapping = $this->get_mapping($course->id, 'step', $section->id);
        $this->assertNotFalse($mapping);
        $this->assertSame($this->ids($cms[2]), $this->get_criteria_cmids($mapping->badgeid));
        $this->assertTrue((new badge($mapping->badgeid))->is_active());
        $this->assertFalse($this->get_mapping($course->id, 'step', get_fast_modinfo($course)->get_section_info(1)->id));

        $format->update_section_format_options(['id' => $section->id, 'stepbadge' => 0]);
        $this->assertFalse((new badge($mapping->badgeid))->is_active());
    }

    /**
     * Moodle awards the badge when the learner completes the activities.
     */
    public function test_badge_is_awarded(): void {
        [$course, $cms] = $this->create_course();
        $student = $this->getDataGenerator()->create_and_enrol($course, 'student');
        (new badge_manager($course->id))->sync();
        $badgeid = $this->get_mapping($course->id, 'firststep')->badgeid;

        $completion = new completion_info($course);
        $modinfo = get_fast_modinfo($course);
        $completion->update_state($modinfo->get_cm($cms[1][0]->cmid), COMPLETION_COMPLETE, $student->id);
        $this->assertFalse((new badge($badgeid))->is_issued($student->id));

        $completion->update_state($modinfo->get_cm($cms[1][1]->cmid), COMPLETION_COMPLETE, $student->id);
        $this->assertTrue((new badge($badgeid))->is_issued($student->id));

        $exported = (new badge_manager($course->id))->export_for_user($student->id);
        $this->assertCount(3, $exported);
        $this->assertSame('firststep', $exported[0]['type']);
        $this->assertTrue($exported[0]['issued']);
        $this->assertNotNull($exported[0]['dateissued']);
        $this->assertStringContainsString('/badges/badge.php', $exported[0]['url']);
        $this->assertFalse($exported[2]['issued']);
        $this->assertNull($exported[0]['issuedcount'], 'The number of awards is only given with the statistics');
    }

    /**
     * Once awarded, a badge is locked: its criteria are kept and disabling it keeps the awards.
     */
    public function test_locked_badges_are_preserved(): void {
        [$course, $cms] = $this->create_course();
        $student = $this->getDataGenerator()->create_and_enrol($course, 'student');
        (new badge_manager($course->id))->sync();
        $badgeid = $this->get_mapping($course->id, 'firststep')->badgeid;
        $badge = new badge($badgeid);
        $badge->issue($student->id, true);
        $badge->set_status(BADGE_STATUS_ACTIVE_LOCKED);

        // A new activity in the first step does not change the criteria of a locked badge.
        $this->getDataGenerator()->create_module('page', [
            'course' => $course->id,
            'section' => 1,
            'completion' => COMPLETION_TRACKING_MANUAL,
        ]);
        (new badge_manager($course->id))->sync();
        $this->assertSame($this->ids($cms[1]), $this->get_criteria_cmids($badgeid));

        course_get_format($course)->update_course_format_options(['badgefirststep' => 0]);
        $badge = new badge($badgeid);
        $this->assertEquals(BADGE_STATUS_INACTIVE_LOCKED, $badge->status);
        $this->assertTrue($badge->is_issued($student->id));
    }

    /**
     * Adding an activity queues a synchronisation which updates the criteria.
     */
    public function test_new_activity_updates_criteria(): void {
        [$course, $cms] = $this->create_course();
        (new badge_manager($course->id))->sync();
        $this->runAdhocTasks(sync_badges::class);

        $new = $this->getDataGenerator()->create_module('page', [
            'course' => $course->id,
            'section' => 1,
            'completion' => COMPLETION_TRACKING_MANUAL,
        ]);
        $this->assertCount(1, \core\task\manager::get_adhoc_tasks(sync_badges::class));
        $this->runAdhocTasks(sync_badges::class);

        $expected = $this->ids(array_merge($cms[1], [$new]));
        $this->assertSame($expected, $this->get_criteria_cmids($this->get_mapping($course->id, 'firststep')->badgeid));
    }

    /**
     * A badge deleted by a teacher is recreated, and badges are not touched when badges are off on the site.
     */
    public function test_deleted_badges_and_site_settings(): void {
        global $DB;
        [$course] = $this->create_course();
        (new badge_manager($course->id))->sync();
        $old = $this->get_mapping($course->id, 'finisher')->badgeid;
        (new badge($old))->delete(false);

        (new badge_manager($course->id))->sync();
        $this->assertNotEquals($old, $this->get_mapping($course->id, 'finisher')->badgeid);

        set_config('enablebadges', 0);
        $this->assertFalse(badge_manager::badges_available());
        $this->assertSame([], (new badge_manager($course->id))->export_for_user(get_admin()->id));
        $count = $DB->count_records('badge', ['courseid' => $course->id]);
        course_get_format($course)->update_course_format_options(['badgefirststepname' => 'Renamed']);
        $this->assertEquals($count, $DB->count_records('badge', ['courseid' => $course->id]));
    }

    /**
     * Leaving the format disables the badges, deleting the course removes the mappings.
     */
    public function test_format_change_and_deletion(): void {
        global $DB;
        [$course] = $this->create_course();
        (new badge_manager($course->id))->sync();

        update_course((object)['id' => $course->id, 'format' => 'topics']);
        (new badge_manager($course->id))->sync();
        foreach (badge_manager::COURSE_TYPES as $type) {
            $this->assertFalse((new badge($this->get_mapping($course->id, $type)->badgeid))->is_active());
        }

        delete_course($course, false);
        $this->assertEquals(0, $DB->count_records('format_waypoint_badges', ['courseid' => $course->id]));
    }

    /**
     * Prohibits the badge capabilities to the editing teachers of a course.
     *
     * @param int $courseid the course id
     */
    protected function prohibit_badges(int $courseid): void {
        global $DB;
        $roleid = $DB->get_field('role', 'id', ['shortname' => 'editingteacher'], MUST_EXIST);
        assign_capability('moodle/badges:createbadge', CAP_PROHIBIT, $roleid, \core\context\course::instance($courseid), true);
    }

    /**
     * The users who cannot manage badges cannot create or change them through the course and step settings.
     */
    public function test_badge_options_need_the_badge_capabilities(): void {
        global $DB;
        [$course] = $this->create_course(['badgesenabled' => 0]);
        $teacher = $this->getDataGenerator()->create_and_enrol($course, 'editingteacher');
        $this->prohibit_badges($course->id);
        $this->setUser($teacher);
        $this->assertFalse(badge_manager::can_configure($course->id));

        update_course((object)[
            'id' => $course->id,
            'badgesenabled' => 1,
            'stepbadges' => 1,
            'badgefinishername' => 'Mine',
            'layout' => 'grid',
        ]);
        $section = get_fast_modinfo($course)->get_section_info(1);
        course_update_section($course, $section, ['stepbadge' => 1, 'estimatedduration' => 15]);

        $format = course_get_format($course->id);
        $options = $format->get_format_options();
        $this->assertEquals(0, $options['badgesenabled']);
        $this->assertEquals(0, $options['stepbadges']);
        $this->assertSame('', $options['badgefinishername']);
        $this->assertSame('grid', $options['layout'], 'The other options are saved');
        $sectionoptions = $format->get_format_options($section);
        $this->assertEquals(0, $sectionoptions['stepbadge']);
        $this->assertEquals(15, $sectionoptions['estimatedduration']);
        $this->assertSame(0, $DB->count_records('badge', ['courseid' => $course->id]));

        // The forms do not offer the options either.
        $this->assertSame('hidden', $format->course_format_options(true)['badgesenabled']['element_type']);
        $this->assertSame('hidden', $format->section_format_options(true)['stepbadge']['element_type']);
    }

    /**
     * Saving the settings without the badge capabilities keeps the badges chosen by someone else.
     */
    public function test_badges_survive_a_save_without_the_capabilities(): void {
        [$course] = $this->create_course();
        course_get_format($course)->update_course_format_options(['badgefinishername' => 'Champion']);
        $teacher = $this->getDataGenerator()->create_and_enrol($course, 'editingteacher');
        $this->prohibit_badges($course->id);
        $this->setUser($teacher);

        update_course((object)['id' => $course->id, 'badgesenabled' => 0, 'badgefinishername' => '']);
        $badge = new badge($this->get_mapping($course->id, 'finisher')->badgeid);
        $this->assertTrue($badge->is_active());
        $this->assertSame('Champion', $badge->name);
    }

    /**
     * Course creators choose the badges of their new course, before they are enrolled in it.
     */
    public function test_course_creators_choose_the_badges(): void {
        $generator = $this->getDataGenerator();
        $creator = $generator->create_user();
        $generator->role_assign('coursecreator', $creator->id, \core\context\system::instance()->id);
        $this->setUser($creator);
        $course = create_course((object)[
            'fullname' => 'New',
            'shortname' => 'new',
            'category' => $generator->create_category()->id,
            'format' => 'waypoint',
            'badgesenabled' => 0,
        ]);
        $this->assertEquals(0, course_get_format($course)->get_format_options()['badgesenabled']);
    }

    /**
     * Leaving the format disables the badges without any other action, coming back enables them again.
     */
    public function test_leaving_the_format_disables_the_badges(): void {
        [$course] = $this->create_course();
        (new badge_manager($course->id))->sync();

        update_course((object)['id' => $course->id, 'format' => 'topics']);
        foreach (badge_manager::COURSE_TYPES as $type) {
            $this->assertFalse((new badge($this->get_mapping($course->id, $type)->badgeid))->is_active());
        }

        update_course((object)['id' => $course->id, 'format' => 'waypoint']);
        foreach (badge_manager::COURSE_TYPES as $type) {
            $this->assertTrue((new badge($this->get_mapping($course->id, $type)->badgeid))->is_active());
        }
    }

    /**
     * Badge names are stored as plain text.
     */
    public function test_badge_names_are_plain_text(): void {
        [$course] = $this->create_course(['stepbadges' => 1]);
        $section = get_fast_modinfo($course)->get_section_info(1);
        course_update_section($course, $section, ['name' => 'Research & development', 'stepbadge' => 1]);
        $badge = new badge($this->get_mapping($course->id, 'step', (int)$section->id)->badgeid);
        $this->assertSame('Step completed: Research & development', $badge->name);
    }

    /**
     * Renaming a step leaves the badges to the background task.
     */
    public function test_renaming_a_step_updates_its_badge_in_background(): void {
        [$course] = $this->create_course(['stepbadges' => 1]);
        $section = get_fast_modinfo($course)->get_section_info(1);
        course_update_section($course, $section, ['name' => 'Before', 'stepbadge' => 1]);
        $badgeid = $this->get_mapping($course->id, 'step', (int)$section->id)->badgeid;
        $this->assertSame('Step completed: Before', (new badge($badgeid))->name);

        course_update_section($course, get_fast_modinfo($course)->get_section_info(1), ['name' => 'After']);
        $this->assertSame('Step completed: Before', (new badge($badgeid))->name);
        $this->runAdhocTasks(sync_badges::class);
        $this->assertSame('Step completed: After', (new badge($badgeid))->name);
    }
}
