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

/**
 * Restore of the Waypoint course format data.
 *
 * @package    format_waypoint
 * @category   backup
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/**
 * Restores the links between the built-in badge types and the restored course badges.
 *
 * When the badges are not part of the backup, the links are dropped and the format creates new badges
 * the next time the course is synchronised.
 *
 * @package    format_waypoint
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class restore_format_waypoint_plugin extends restore_format_plugin {
    /** @var array The badge links read from the backup. */
    protected $badgelinks = [];

    /**
     * Defines the course level paths.
     *
     * @return restore_path_element[]
     */
    public function define_course_plugin_structure() {
        return [new restore_path_element('waypoint_badge', $this->get_pathfor('/badges/badge'))];
    }

    /**
     * Keeps a badge link until the badges and sections are restored.
     *
     * @param array|stdClass $data the backed up link
     */
    public function process_waypoint_badge($data) {
        $this->badgelinks[] = (object)$data;
    }

    /**
     * Recreates the badge links once the whole course is restored.
     */
    public function after_restore_course() {
        global $DB;

        $courseid = $this->step->get_task()->get_courseid();
        $now = time();
        foreach ($this->badgelinks as $link) {
            $badgeid = $this->get_mappingid('badge', $link->badgeid);
            $sectionid = $link->sectionid ? $this->get_mappingid('course_section', $link->sectionid) : 0;
            if (!$badgeid || ($link->sectionid && !$sectionid)) {
                continue;
            }
            $conditions = ['courseid' => $courseid, 'badgetype' => $link->badgetype, 'sectionid' => $sectionid];
            if ($DB->record_exists('format_waypoint_badges', $conditions)) {
                continue;
            }
            $DB->insert_record('format_waypoint_badges', (object)($conditions + [
                'badgeid' => $badgeid,
                'timecreated' => $now,
                'timemodified' => $now,
            ]));
        }
    }
}
