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

use core\context\course as context_course;
use core_external\external_api;

/**
 * Tests of the Waypoint course format class.
 *
 * @package    format_waypoint
 * @category   test
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[\PHPUnit\Framework\Attributes\CoversClass(\format_waypoint::class)]
final class format_waypoint_test extends \advanced_testcase {
    #[\Override]
    public static function setUpBeforeClass(): void {
        global $CFG;
        parent::setUpBeforeClass();
        require_once($CFG->dirroot . '/course/lib.php');
        require_once($CFG->libdir . '/badgeslib.php');
    }

    /**
     * Steps get a default name, the general section is the introduction.
     */
    public function test_section_names(): void {
        $this->resetAfterTest();
        $course = $this->getDataGenerator()->create_course(['format' => 'waypoint', 'numsections' => 2]);
        $format = course_get_format($course);
        $sections = get_fast_modinfo($course)->get_section_info_all();

        $this->assertSame(get_string('section0name', 'format_waypoint'), $format->get_section_name($sections[0]));
        $this->assertSame(get_string('stepdefaultname', 'format_waypoint', 2), $format->get_section_name($sections[2]));

        course_update_section($course, $sections[1], ['name' => 'Visualiser les données']);
        $this->assertSame('Visualiser les données', $format->get_section_name(get_fast_modinfo($course)->get_section_info(1)));
    }

    /**
     * The format uses sections, the course index and the core linear navigation.
     */
    public function test_capabilities_of_the_format(): void {
        $this->resetAfterTest();
        $course = $this->getDataGenerator()->create_course(['format' => 'waypoint']);
        $format = course_get_format($course);
        $this->assertTrue($format->uses_sections());
        $this->assertTrue($format->uses_course_index());
        $this->assertTrue($format->supports_components());
        $this->assertTrue($format->supports_ajax()->capable);
        $this->assertTrue(\format_waypoint::uses_linear_navigation());
        $this->assertFalse($format->uses_indentation());
    }

    /**
     * Default course options, and the normalisation of the submitted values.
     */
    public function test_course_options(): void {
        $this->resetAfterTest();
        $this->setAdminUser();
        $course = $this->getDataGenerator()->create_course(['format' => 'waypoint']);
        $format = course_get_format($course);

        $options = $format->get_format_options();
        $this->assertSame('path', $options['layout']);
        $this->assertEquals(1, $options['showresume']);
        $this->assertEquals(1, $options['badgesenabled']);
        $this->assertSame('', $options['accentcolor']);

        $format->update_course_format_options([
            'layout' => 'spiral',
            'accentcolor' => '0f766e',
            'bannercolor' => 'not a colour',
            'badgefirststepname' => '  <b>Bon départ</b> ',
        ]);
        $options = course_get_format($course->id)->get_format_options();
        $this->assertSame('path', $options['layout']);
        $this->assertSame('#0F766E', $options['accentcolor']);
        $this->assertSame('', $options['bannercolor']);
        $this->assertSame('Bon départ', $options['badgefirststepname']);
    }

    /**
     * New courses follow the site default for the built-in badges.
     */
    public function test_default_badges_setting(): void {
        $this->resetAfterTest();
        set_config('defaultbadges', 0, 'format_waypoint');
        $course = $this->getDataGenerator()->create_course(['format' => 'waypoint']);
        $this->assertEquals(0, course_get_format($course)->get_format_options()['badgesenabled']);
    }

    /**
     * Colours are validated, including their contrast with white text.
     */
    public function test_edit_form_validation(): void {
        $this->resetAfterTest();
        $course = $this->getDataGenerator()->create_course(['format' => 'waypoint']);
        $format = course_get_format($course);

        $errors = $format->edit_form_validation(['accentcolor' => '#4338CA', 'bannercolor' => ''], [], []);
        $this->assertSame([], $errors);

        $errors = $format->edit_form_validation(['accentcolor' => 'blue', 'bannercolor' => '#FDE68A'], [], []);
        $this->assertSame(get_string('error:invalidcolour', 'format_waypoint'), $errors['accentcolor']);
        $this->assertArrayHasKey('bannercolor', $errors);

        set_config('enforcecontrast', 0, 'format_waypoint');
        $errors = $format->edit_form_validation(['accentcolor' => '#FDE68A'], [], []);
        $this->assertSame([], $errors);
    }

    /**
     * Section options: the estimated duration cannot be negative.
     */
    public function test_section_options(): void {
        $this->resetAfterTest();
        $this->setAdminUser();
        $course = $this->getDataGenerator()->create_course(['format' => 'waypoint', 'numsections' => 1]);
        $format = course_get_format($course);
        $section = get_fast_modinfo($course)->get_section_info(1);

        $format->update_section_format_options(['id' => $section->id, 'estimatedduration' => -20, 'stepbadge' => 1]);
        $options = course_get_format($course->id)->get_format_options($section);
        $this->assertEquals(0, $options['estimatedduration']);
        $this->assertEquals(1, $options['stepbadge']);
    }

    /**
     * The banner submitted in the course form is stored in the course context.
     */
    public function test_banner_upload(): void {
        global $USER;
        $this->resetAfterTest();
        $this->setAdminUser();
        $course = $this->getDataGenerator()->create_course(['format' => 'waypoint']);

        $draftitemid = file_get_unused_draft_itemid();
        get_file_storage()->create_file_from_string([
            'contextid' => \core\context\user::instance($USER->id)->id,
            'component' => 'user',
            'filearea' => 'draft',
            'itemid' => $draftitemid,
            'filepath' => '/',
            'filename' => 'banner.png',
        ], 'image');

        course_get_format($course)->update_course_format_options([\format_waypoint::BANNER_FIELD => $draftitemid]);

        $files = get_file_storage()->get_area_files(
            context_course::instance($course->id)->id,
            'format_waypoint',
            \format_waypoint::BANNER_FILEAREA,
            0,
            'id',
            false,
        );
        $this->assertCount(1, $files);
        $this->assertSame('banner.png', reset($files)->get_filename());
    }

    /**
     * Course and section pages use the expected URLs.
     */
    public function test_get_view_url(): void {
        $this->resetAfterTest();
        $course = $this->getDataGenerator()->create_course(['format' => 'waypoint', 'numsections' => 2]);
        $format = course_get_format($course);
        $section = get_fast_modinfo($course)->get_section_info(1);

        $this->assertStringEndsWith('/course/view.php', $format->get_view_url(null)->get_path(false));
        $url = $format->get_view_url($section);
        $this->assertStringEndsWith('/course/view.php', $url->get_path(false));
        $this->assertStringEndsWith('#section-1', $url->out(false));
        $sectionurl = $format->get_view_url($section, ['navigation' => true]);
        $this->assertStringEndsWith('/course/section.php', $sectionurl->get_path(false));
    }

    /**
     * Section names can be edited in place.
     */
    public function test_inplace_editable(): void {
        global $CFG, $DB, $PAGE;
        require_once($CFG->dirroot . '/lib/external/externallib.php');
        $this->resetAfterTest();
        $user = $this->getDataGenerator()->create_user();
        $course = $this->getDataGenerator()->create_course(['format' => 'waypoint', 'numsections' => 2]);
        $teacherrole = $DB->get_record('role', ['shortname' => 'editingteacher']);
        $this->getDataGenerator()->enrol_user($user->id, $course->id, $teacherrole->id);
        $this->setUser($user);
        $section = $DB->get_record('course_sections', ['course' => $course->id, 'section' => 2]);

        $PAGE->set_context(context_course::instance($course->id));
        $result = \core_external::update_inplace_editable('format_waypoint', 'sectionname', $section->id, 'Projet final');
        $result = external_api::clean_returnvalue(\core_external::update_inplace_editable_returns(), $result);
        $this->assertSame('Projet final', $result['value']);
        $this->assertSame('Projet final', $DB->get_field('course_sections', 'name', ['id' => $section->id]));

        $this->assertNull(format_waypoint_inplace_editable('unknown', $section->id, 'x'));
    }

    /**
     * Course deletion removes the badge mappings.
     */
    public function test_delete_format_data(): void {
        global $DB;
        $this->resetAfterTest();
        $course = $this->getDataGenerator()->create_course(['format' => 'waypoint']);
        $DB->insert_record('format_waypoint_badges', (object)[
            'courseid' => $course->id,
            'sectionid' => 0,
            'badgetype' => 'finisher',
            'badgeid' => 42,
        ]);
        course_get_format($course)->delete_format_data();
        $this->assertFalse($DB->record_exists('format_waypoint_badges', ['courseid' => $course->id]));
    }

    /**
     * The format options are exposed to the web services.
     */
    public function test_get_config_for_external(): void {
        $this->resetAfterTest();
        $course = $this->getDataGenerator()->create_course(['format' => 'waypoint']);
        $config = course_get_format($course)->get_config_for_external();
        $this->assertArrayHasKey('layout', $config);
        $this->assertArrayHasKey('badgesenabled', $config);
    }
}
