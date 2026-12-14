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
 * Backup of the Waypoint course format data.
 *
 * @package    format_waypoint
 * @category   backup
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/**
 * Backs up the links between the built-in badge types and the course badges.
 *
 * @package    format_waypoint
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class backup_format_waypoint_plugin extends backup_format_plugin {
    /**
     * Defines the course level structure.
     *
     * @return backup_plugin_element
     */
    protected function define_course_plugin_structure() {
        $plugin = $this->get_plugin_element(null, $this->get_format_condition(), 'waypoint');
        $wrapper = new backup_nested_element($this->get_recommended_name());
        $badges = new backup_nested_element('badges');
        $badge = new backup_nested_element('badge', ['id'], ['sectionid', 'badgetype', 'badgeid']);

        $plugin->add_child($wrapper);
        $wrapper->add_child($badges);
        $badges->add_child($badge);

        $badge->set_source_table('format_waypoint_badges', ['courseid' => backup::VAR_COURSEID]);
        return $plugin;
    }
}
