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
 * Site settings of the Waypoint course format: the defaults of the institution.
 *
 * @package    format_waypoint
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

require_once($CFG->dirroot . '/course/format/waypoint/lib.php');

use format_waypoint\admin\setting_colour;
use format_waypoint\local\branding;

if ($ADMIN->fulltree) {
    $settings->add(new admin_setting_heading(
        'format_waypoint/appearanceheading',
        get_string('settings:appearance', 'format_waypoint'),
        get_string('settings:appearance_desc', 'format_waypoint'),
    ));

    $settings->add(new setting_colour(
        'format_waypoint/accentcolor',
        get_string('accentcolor', 'format_waypoint'),
        get_string('settings:accentcolor_desc', 'format_waypoint'),
        branding::DEFAULT_ACCENT,
    ));

    $settings->add(new setting_colour(
        'format_waypoint/bannercolor',
        get_string('bannercolor', 'format_waypoint'),
        get_string('settings:bannercolor_desc', 'format_waypoint'),
        branding::DEFAULT_BANNER_COLOUR,
    ));

    $setting = new admin_setting_configstoredfile(
        'format_waypoint/defaultbanner',
        get_string('settings:defaultbanner', 'format_waypoint'),
        get_string('settings:defaultbanner_desc', 'format_waypoint'),
        format_waypoint::DEFAULT_BANNER_FILEAREA,
        0,
        ['maxfiles' => 1, 'accepted_types' => ['web_image']],
    );
    $settings->add($setting);

    $settings->add(new admin_setting_configcheckbox(
        'format_waypoint/allowcustomisation',
        get_string('settings:allowcustomisation', 'format_waypoint'),
        get_string('settings:allowcustomisation_desc', 'format_waypoint'),
        1,
    ));

    $settings->add(new admin_setting_configcheckbox(
        'format_waypoint/enforcecontrast',
        get_string('settings:enforcecontrast', 'format_waypoint'),
        get_string('settings:enforcecontrast_desc', 'format_waypoint'),
        1,
    ));

    $settings->add(new admin_setting_configcheckbox(
        'format_waypoint/enforcebanner',
        get_string('settings:enforcebanner', 'format_waypoint'),
        get_string('settings:enforcebanner_desc', 'format_waypoint'),
        0,
    ));

    $settings->add(new admin_setting_heading(
        'format_waypoint/badgesheading',
        get_string('badges', 'format_waypoint'),
        get_string('settings:badges_desc', 'format_waypoint'),
    ));

    $settings->add(new admin_setting_configcheckbox(
        'format_waypoint/defaultbadges',
        get_string('settings:defaultbadges', 'format_waypoint'),
        get_string('settings:defaultbadges_desc', 'format_waypoint'),
        1,
    ));
}
