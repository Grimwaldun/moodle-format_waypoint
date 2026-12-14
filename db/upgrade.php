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
 * Upgrade steps of the Waypoint course format.
 *
 * @package    format_waypoint
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

use format_waypoint\local\branding;

/**
 * Upgrades the Waypoint course format.
 *
 * @param int $oldversion the version being upgraded from
 * @return bool
 */
function xmldb_format_waypoint_upgrade($oldversion) {
    if ($oldversion < 2026121300) {
        // Version 0.1.0 could store "1" instead of the colour chosen by the administrator.
        $defaults = ['accentcolor' => branding::DEFAULT_ACCENT, 'bannercolor' => branding::DEFAULT_BANNER_COLOUR];
        foreach ($defaults as $name => $default) {
            $value = get_config('format_waypoint', $name);
            if ($value === false || branding::normalise_colour((string)$value) === null) {
                set_config($name, $default, 'format_waypoint');
            }
        }
        upgrade_plugin_savepoint(true, 2026121300, 'format', 'waypoint');
    }
    return true;
}
