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

use core\event\base as event_base;
use core\event\course_deleted;
use core\event\course_updated;
use format_waypoint\local\badge_manager;
use format_waypoint\task\sync_badges;

/**
 * Event observers of the Waypoint course format.
 *
 * @package    format_waypoint
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class observer {
    /**
     * Queues a badge synchronisation when the activities or the steps of a Waypoint course change.
     *
     * The synchronisation runs as an ad hoc task so that editing the course stays fast. Identical
     * tasks are merged, so a burst of changes only triggers one synchronisation.
     *
     * @param event_base $event the event
     */
    public static function course_structure_changed(event_base $event): void {
        global $DB;

        if (empty($event->courseid) || $event->courseid == SITEID || !badge_manager::badges_available()) {
            return;
        }
        if ($DB->get_field('course', 'format', ['id' => $event->courseid]) !== 'waypoint') {
            return;
        }
        sync_badges::queue((int)$event->courseid);
    }

    /**
     * Disables the built-in badges of a course that leaves the format.
     *
     * @param course_updated $event the event
     */
    public static function course_updated(course_updated $event): void {
        global $DB;

        $courseid = (int)$event->objectid;
        if (!badge_manager::has_mappings($courseid)) {
            return;
        }
        // When the course uses the format, the badges are synchronised with its options.
        if ($DB->get_field('course', 'format', ['id' => $courseid]) !== 'waypoint') {
            (new badge_manager($courseid))->sync();
        }
    }

    /**
     * Removes the badge mappings of a deleted course.
     *
     * @param course_deleted $event the event
     */
    public static function course_deleted(course_deleted $event): void {
        badge_manager::delete_course_mappings((int)$event->objectid);
    }
}
