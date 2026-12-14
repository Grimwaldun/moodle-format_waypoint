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

namespace format_waypoint\task;

use core\task\adhoc_task;
use core\task\manager;
use format_waypoint\local\badge_manager;

/**
 * Synchronises the built-in badges of a Waypoint course with its activities.
 *
 * @package    format_waypoint
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class sync_badges extends adhoc_task {
    /**
     * Queues the synchronisation of a course, unless one is already queued.
     *
     * @param int $courseid the course id
     */
    public static function queue(int $courseid): void {
        $task = new self();
        $task->set_custom_data(['courseid' => $courseid]);
        $task->set_component('format_waypoint');
        manager::queue_adhoc_task($task, true);
    }

    #[\Override]
    public function get_name(): string {
        return get_string('task:syncbadges', 'format_waypoint');
    }

    #[\Override]
    public function execute(): void {
        global $DB;
        $courseid = (int)($this->get_custom_data()->courseid ?? 0);
        if (!$courseid || !$DB->record_exists('course', ['id' => $courseid])) {
            return;
        }
        (new badge_manager($courseid))->sync();
    }
}
