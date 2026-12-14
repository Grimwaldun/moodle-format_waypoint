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

namespace format_waypoint;

use backup;
use backup_controller;
use format_waypoint\local\badge_manager;
use restore_controller;

/**
 * Tests of the backup and restore of the badge links.
 *
 * @package    format_waypoint
 * @category   test
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[\PHPUnit\Framework\Attributes\CoversClass(\backup_format_waypoint_plugin::class)]
#[\PHPUnit\Framework\Attributes\CoversClass(\restore_format_waypoint_plugin::class)]
final class backup_restore_test extends \advanced_testcase {
    #[\Override]
    public static function setUpBeforeClass(): void {
        global $CFG;
        parent::setUpBeforeClass();
        require_once($CFG->dirroot . '/backup/util/includes/backup_includes.php');
        require_once($CFG->dirroot . '/backup/util/includes/restore_includes.php');
        require_once($CFG->libdir . '/completionlib.php');
    }

    /**
     * Backs up a course and restores it into a new course.
     *
     * @param int $courseid the course to back up
     * @param bool $withbadges whether the badges are part of the backup
     * @return int the new course id
     */
    protected function backup_and_restore(int $courseid, bool $withbadges): int {
        global $CFG, $USER;
        $CFG->backup_file_logger_level = backup::LOG_NONE;

        $bc = new backup_controller(
            backup::TYPE_1COURSE,
            $courseid,
            backup::FORMAT_MOODLE,
            backup::INTERACTIVE_NO,
            backup::MODE_IMPORT,
            $USER->id
        );
        $bc->get_plan()->get_setting('badges')->set_value($withbadges);
        $backupid = $bc->get_backupid();
        $bc->execute_plan();
        $bc->destroy();

        $newcourseid = \restore_dbops::create_new_course('Restored', 'restored', get_course($courseid)->category);
        $rc = new restore_controller(
            $backupid,
            $newcourseid,
            backup::INTERACTIVE_NO,
            backup::MODE_IMPORT,
            $USER->id,
            backup::TARGET_NEW_COURSE
        );
        $rc->get_plan()->get_setting('badges')->set_value($withbadges);
        $this->assertTrue($rc->execute_precheck());
        $rc->execute_plan();
        $rc->destroy();
        return $newcourseid;
    }

    /**
     * Creates a Waypoint course with its built-in badges.
     *
     * @return \stdClass the course
     */
    protected function create_course(): \stdClass {
        $generator = $this->getDataGenerator();
        $course = $generator->create_course(['format' => 'waypoint', 'numsections' => 2, 'enablecompletion' => 1]);
        foreach ([1, 2] as $section) {
            $generator->create_module('page', [
                'course' => $course->id,
                'section' => $section,
                'completion' => COMPLETION_TRACKING_MANUAL,
            ]);
        }
        (new badge_manager($course->id))->sync();
        return $course;
    }

    /**
     * Restored badges keep their link with the format.
     */
    public function test_links_follow_the_restored_badges(): void {
        global $DB;
        $this->resetAfterTest();
        $this->setAdminUser();
        set_config('enablebadges', 1);
        set_config('badges_allowcoursebadges', 1);
        set_config('enablecompletion', 1);

        $course = $this->create_course();
        $newcourseid = $this->backup_and_restore($course->id, true);

        $links = $DB->get_records('format_waypoint_badges', ['courseid' => $newcourseid]);
        $this->assertCount(3, $links);
        foreach ($links as $link) {
            $this->assertEquals($newcourseid, $DB->get_field('badge', 'courseid', ['id' => $link->badgeid]));
        }

        // Synchronising the restored course does not create duplicates.
        (new badge_manager($newcourseid))->sync();
        $this->assertEquals(3, $DB->count_records('badge', ['courseid' => $newcourseid]));
    }

    /**
     * Without the badges in the backup, the links are dropped.
     */
    public function test_links_dropped_without_badges(): void {
        global $DB;
        $this->resetAfterTest();
        $this->setAdminUser();
        set_config('enablebadges', 1);
        set_config('badges_allowcoursebadges', 1);
        set_config('enablecompletion', 1);

        $course = $this->create_course();
        $newcourseid = $this->backup_and_restore($course->id, false);
        $this->assertEquals(0, $DB->count_records('format_waypoint_badges', ['courseid' => $newcourseid]));
    }
}
