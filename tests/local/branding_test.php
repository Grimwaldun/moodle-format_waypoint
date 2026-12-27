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

use core\context\course as context_course;
use core\context\system as context_system;

/**
 * Tests of the colours and banner resolution.
 *
 * @package    format_waypoint
 * @category   test
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[\PHPUnit\Framework\Attributes\CoversClass(branding::class)]
final class branding_test extends \advanced_testcase {
    /**
     * Data provider for test_normalise_colour.
     *
     * @return array
     */
    public static function normalise_colour_provider(): array {
        return [
            'long form' => ['#4338ca', '#4338CA'],
            'short form' => ['#abc', '#AABBCC'],
            'without hash' => ['16181d', '#16181D'],
            'with spaces' => ['  #0f766e ', '#0F766E'],
            'invalid characters' => ['#GG0000', null],
            'wrong length' => ['#12345', null],
            'empty' => ['', null],
            'css injection' => ['#000; background: red', null],
        ];
    }

    /**
     * Colours are normalised or rejected.
     *
     * @param string $input the colour
     * @param string|null $expected the expected result
     */
    #[\PHPUnit\Framework\Attributes\DataProvider('normalise_colour_provider')]
    public function test_normalise_colour(string $input, ?string $expected): void {
        $this->assertSame($expected, branding::normalise_colour($input));
    }

    /**
     * Contrast ratios follow the WCAG formula.
     */
    public function test_contrast_ratio(): void {
        $this->assertEqualsWithDelta(21.0, branding::contrast_ratio('#000000', '#FFFFFF'), 0.01);
        $this->assertEqualsWithDelta(1.0, branding::contrast_ratio('#4338CA', '#4338CA'), 0.01);
        // Known value: #0F766E against white is about 5.47:1.
        $this->assertEqualsWithDelta(5.47, branding::contrast_ratio('#0F766E', '#FFFFFF'), 0.02);
        $this->assertTrue(branding::has_sufficient_contrast(branding::DEFAULT_ACCENT));
        $this->assertTrue(branding::has_sufficient_contrast(branding::DEFAULT_BANNER_COLOUR));
        $this->assertFalse(branding::has_sufficient_contrast('#FDE68A'));
        $this->assertFalse(branding::has_sufficient_contrast('#EA580C'));
    }

    /**
     * Tints move towards white.
     */
    public function test_tint(): void {
        $this->assertSame('#000000', branding::tint('#000000', 0));
        $this->assertSame('#FFFFFF', branding::tint('#000000', 1));
        $this->assertSame('#808080', branding::tint('#000000', 0.5));
        $this->assertSame('#FFFFFF', branding::tint('#123456', 3));
    }

    /**
     * Course colours override the site colours, unless the site forbids it.
     */
    public function test_colour_priority(): void {
        $this->resetAfterTest();
        $course = $this->getDataGenerator()->create_course(['format' => 'waypoint']);
        $format = course_get_format($course);

        $branding = new branding($format);
        $this->assertSame(branding::DEFAULT_ACCENT, $branding->get_accent());
        $this->assertSame(branding::DEFAULT_BANNER_COLOUR, $branding->get_banner_colour());

        set_config('accentcolor', '#0f766e', 'format_waypoint');
        $this->assertSame('#0F766E', (new branding($format))->get_accent());

        $format->update_course_format_options(['accentcolor' => '#1d4ed8', 'bannercolor' => '#3b1f2b']);
        $format = course_get_format($course->id);
        $this->assertSame('#1D4ED8', (new branding($format))->get_accent());
        $this->assertSame('#3B1F2B', (new branding($format))->get_banner_colour());

        set_config('allowcustomisation', 0, 'format_waypoint');
        $this->assertSame('#0F766E', (new branding($format))->get_accent());
        $this->assertSame(branding::DEFAULT_BANNER_COLOUR, (new branding($format))->get_banner_colour());
    }

    /**
     * The course banner is used first, then the site banner. The site can enforce its banner.
     */
    public function test_banner_url(): void {
        $this->resetAfterTest();
        $course = $this->getDataGenerator()->create_course(['format' => 'waypoint']);
        $format = course_get_format($course);
        $fs = get_file_storage();

        $this->assertNull((new branding($format))->get_banner_url());

        $fs->create_file_from_string([
            'contextid' => context_system::instance()->id,
            'component' => 'format_waypoint',
            'filearea' => \format_waypoint::DEFAULT_BANNER_FILEAREA,
            'itemid' => 0,
            'filepath' => '/',
            'filename' => 'site.png',
        ], 'site');
        $this->assertStringContainsString('/site.png', (new branding($format))->get_banner_url()->out(false));

        $fs->create_file_from_string([
            'contextid' => context_course::instance($course->id)->id,
            'component' => 'format_waypoint',
            'filearea' => \format_waypoint::BANNER_FILEAREA,
            'itemid' => 0,
            'filepath' => '/',
            'filename' => 'course.png',
        ], 'course');
        $this->assertStringContainsString('/course.png', (new branding($format))->get_banner_url()->out(false));

        set_config('enforcebanner', 1, 'format_waypoint');
        $this->assertStringContainsString('/site.png', (new branding($format))->get_banner_url()->out(false));

        $format->update_course_format_options(['bannerheight' => branding::HEIGHT_NONE]);
        $this->assertNull((new branding(course_get_format($course->id)))->get_banner_url());
    }

    /**
     * Invalid stored values fall back to safe defaults and the CSS variables only contain valid colours.
     */
    public function test_export_is_safe(): void {
        global $DB;
        $this->resetAfterTest();
        $course = $this->getDataGenerator()->create_course(['format' => 'waypoint']);
        $format = course_get_format($course);
        $format->update_course_format_options(['bannerheight' => 'large']);
        $DB->set_field('course_format_options', 'value', 'red;}', ['courseid' => $course->id, 'name' => 'bannerheight']);
        $DB->delete_records('course_format_options', ['courseid' => $course->id, 'name' => 'accentcolor']);
        $DB->insert_record('course_format_options', (object)[
            'courseid' => $course->id,
            'format' => 'waypoint',
            'sectionid' => 0,
            'name' => 'accentcolor',
            'value' => 'url(javascript:alert(1))',
        ]);

        \core_courseformat\base::reset_course_cache($course->id);
        $branding = new branding(course_get_format($course->id));
        $data = $branding->export();
        $this->assertSame(branding::HEIGHT_NORMAL, $data['bannerheight']);
        $this->assertSame(branding::DEFAULT_ACCENT, $data['accent']);
        $this->assertDoesNotMatchRegularExpression('/javascript|;\}/', $branding->get_css_variables());
    }

    /**
     * The colours derived from the accent and the banner stay readable, whatever the course colours.
     *
     * @param string $accent the accent colour
     * @param string $banner the banner colour
     */
    #[\PHPUnit\Framework\Attributes\DataProvider('readable_colours_provider')]
    public function test_derived_colours_are_readable(string $accent, string $banner): void {
        $this->resetAfterTest();
        $course = $this->getDataGenerator()->create_course(['format' => 'waypoint']);
        course_get_format($course)->update_course_format_options(['accentcolor' => $accent, 'bannercolor' => $banner]);
        $data = (new branding(course_get_format($course->id)))->export();
        foreach (['bannercolor', 'bannerpanel'] as $background) {
            foreach (['bannerlight', 'bannermuted'] as $text) {
                $this->assertGreaterThanOrEqual(
                    branding::MIN_CONTRAST,
                    branding::contrast_ratio($data[$text], $data[$background]),
                    "$text on $background",
                );
            }
            $this->assertTrue(branding::has_sufficient_contrast($data[$background]), $background);
        }
        $this->assertGreaterThanOrEqual(branding::MIN_CONTRAST, branding::contrast_ratio($accent, $data['accentsoft']));
    }

    /**
     * Colours accepted by the contrast check.
     *
     * @return array[]
     */
    public static function readable_colours_provider(): array {
        return [
            'defaults' => ['#4338CA', '#16181D'],
            'same green' => ['#15803D', '#15803D'],
            'lightest grey accepted' => ['#767676', '#767676'],
            'black' => ['#000000', '#000000'],
        ];
    }
}
