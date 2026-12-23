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

namespace format_waypoint\admin;

defined('MOODLE_INTERNAL') || die();

global $CFG;
// Loaded at file level so that the CoversFunction target exists when PHPUnit validates it.
require_once($CFG->dirroot . '/course/format/waypoint/db/upgrade.php');

/**
 * Tests of the colour setting of the institution.
 *
 * @package    format_waypoint
 * @category   test
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[\PHPUnit\Framework\Attributes\CoversClass(setting_colour::class)]
#[\PHPUnit\Framework\Attributes\CoversFunction('xmldb_format_waypoint_upgrade')]
final class setting_colour_test extends \advanced_testcase {
    #[\Override]
    public static function setUpBeforeClass(): void {
        global $CFG;
        parent::setUpBeforeClass();
        require_once($CFG->libdir . '/adminlib.php');
    }

    /**
     * Valid colours are stored in the #RRGGBB form, others are rejected with a message.
     */
    public function test_write_setting(): void {
        $this->resetAfterTest();
        $setting = new setting_colour('format_waypoint/accentcolor', 'Accent', '', '#4338CA');

        $this->assertSame('', $setting->write_setting('#0f766e'));
        $this->assertSame('#0F766E', get_config('format_waypoint', 'accentcolor'));

        $this->assertSame(get_string('error:invalidcolour', 'format_waypoint'), $setting->write_setting('blue'));
        $this->assertStringContainsString('4.5', $setting->write_setting('#FDE68A'));
        $this->assertSame('#0F766E', get_config('format_waypoint', 'accentcolor'), 'Rejected values are not saved');

        set_config('enforcecontrast', 0, 'format_waypoint');
        $this->assertSame('', $setting->write_setting('#FDE68A'));
        $this->assertSame('#FDE68A', get_config('format_waypoint', 'accentcolor'));
    }

    /**
     * The default value is saved when the plugin is installed.
     */
    public function test_default_is_a_colour(): void {
        $this->assertSame('#4338CA', get_config('format_waypoint', 'accentcolor'));
        $this->assertSame('#16181D', get_config('format_waypoint', 'bannercolor'));
    }

    /**
     * The upgrade repairs the colours saved as "1" by version 0.1.0 and keeps the valid ones.
     */
    public function test_upgrade_repairs_colours(): void {
        global $CFG;
        require_once($CFG->libdir . '/upgradelib.php');
        $this->resetAfterTest();
        set_config('version', 2026121200, 'format_waypoint');
        set_config('accentcolor', '1', 'format_waypoint');
        set_config('bannercolor', '#3B1F2B', 'format_waypoint');

        $this->assertTrue(xmldb_format_waypoint_upgrade(2026121200));
        $this->assertSame('#4338CA', get_config('format_waypoint', 'accentcolor'));
        $this->assertSame('#3B1F2B', get_config('format_waypoint', 'bannercolor'));
    }
}
