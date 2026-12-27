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
use core\url;
use core_courseformat\base as course_format;

/**
 * Resolves the colours and the banner of a course, from the course options down to the site defaults.
 *
 * The order of priority is: course option (when the site allows it), site setting, built-in default.
 *
 * @package    format_waypoint
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class branding {
    /** @var string Built-in accent colour. */
    public const DEFAULT_ACCENT = '#4338CA';

    /** @var string Built-in banner and header colour. */
    public const DEFAULT_BANNER_COLOUR = '#16181D';

    /** @var float Minimum contrast ratio between a colour and white text (WCAG 2.2 AA, normal text). */
    public const MIN_CONTRAST = 4.5;

    /** @var string No banner. */
    public const HEIGHT_NONE = 'none';

    /** @var string Compact banner. */
    public const HEIGHT_COMPACT = 'compact';

    /** @var string Normal banner. */
    public const HEIGHT_NORMAL = 'normal';

    /** @var string Large banner. */
    public const HEIGHT_LARGE = 'large';

    /** @var string Banner image centred. */
    public const POSITION_CENTER = 'center';

    /** @var string Banner image aligned on its top edge. */
    public const POSITION_TOP = 'top';

    /** @var string Banner image aligned on its bottom edge. */
    public const POSITION_BOTTOM = 'bottom';

    /** @var array|null The exported data, cached. */
    protected ?array $data = null;

    /**
     * Constructor.
     *
     * @param course_format $format the course format instance
     */
    public function __construct(
        /** @var course_format the course format instance */
        protected readonly course_format $format,
    ) {
    }

    /**
     * Normalises a colour to the #RRGGBB form.
     *
     * @param string $colour a colour in the #RGB or #RRGGBB form, with or without the hash
     * @return string|null the normalised colour, or null if it is not valid
     */
    public static function normalise_colour(string $colour): ?string {
        $colour = ltrim(trim($colour), '#');
        if (preg_match('/^[0-9a-f]{3}$/i', $colour)) {
            $colour = $colour[0] . $colour[0] . $colour[1] . $colour[1] . $colour[2] . $colour[2];
        }
        if (!preg_match('/^[0-9a-f]{6}$/i', $colour)) {
            return null;
        }
        return '#' . strtoupper($colour);
    }

    /**
     * Relative luminance of a colour, as defined by WCAG.
     *
     * @param string $colour a valid colour
     * @return float the luminance, between 0 and 1
     */
    public static function relative_luminance(string $colour): float {
        $colour = self::normalise_colour($colour) ?? self::DEFAULT_ACCENT;
        $channels = array_map(
            static function (string $hex): float {
                $value = hexdec($hex) / 255;
                return $value <= 0.04045 ? $value / 12.92 : (($value + 0.055) / 1.055) ** 2.4;
            },
            str_split(substr($colour, 1), 2),
        );
        return 0.2126 * $channels[0] + 0.7152 * $channels[1] + 0.0722 * $channels[2];
    }

    /**
     * Contrast ratio between two colours, as defined by WCAG.
     *
     * @param string $first a valid colour
     * @param string $second a valid colour
     * @return float the ratio, between 1 and 21
     */
    public static function contrast_ratio(string $first, string $second): float {
        $lighter = max(self::relative_luminance($first), self::relative_luminance($second));
        $darker = min(self::relative_luminance($first), self::relative_luminance($second));
        return ($lighter + 0.05) / ($darker + 0.05);
    }

    /**
     * Whether white text is readable on the given colour.
     *
     * @param string $colour a valid colour
     * @return bool
     */
    public static function has_sufficient_contrast(string $colour): bool {
        return self::contrast_ratio($colour, '#FFFFFF') >= self::MIN_CONTRAST;
    }

    /**
     * Mixes a colour with white.
     *
     * @param string $colour a valid colour
     * @param float $amount the amount of white, between 0 (the colour) and 1 (white)
     * @return string the resulting colour
     */
    public static function tint(string $colour, float $amount): string {
        $colour = self::normalise_colour($colour) ?? self::DEFAULT_ACCENT;
        $amount = min(1, max(0, $amount));
        $result = '#';
        foreach (str_split(substr($colour, 1), 2) as $hex) {
            $value = hexdec($hex);
            $result .= sprintf('%02X', (int)round($value + (255 - $value) * $amount));
        }
        return $result;
    }

    /**
     * Mixes a colour with white until it is readable on the given backgrounds.
     *
     * @param string $colour a valid colour
     * @param float $amount the smallest amount of white
     * @param string[] $backgrounds the background colours
     * @return string the resulting colour, white when no tint is readable
     */
    public static function readable_tint(string $colour, float $amount, array $backgrounds): string {
        for (; $amount < 1; $amount += 0.05) {
            $tint = self::tint($colour, $amount);
            $ratios = array_map(fn($background) => self::contrast_ratio($tint, $background), $backgrounds);
            if (min($ratios) >= self::MIN_CONTRAST) {
                return $tint;
            }
        }
        return '#FFFFFF';
    }

    /**
     * Mixes a colour with white, keeping the colour itself readable on the result.
     *
     * @param string $colour a valid colour
     * @param float $amount the smallest amount of white
     * @return string the resulting background colour
     */
    public static function readable_background(string $colour, float $amount): string {
        for (; $amount < 1; $amount += 0.01) {
            $tint = self::tint($colour, $amount);
            if (self::contrast_ratio($colour, $tint) >= self::MIN_CONTRAST) {
                return $tint;
            }
        }
        return '#FFFFFF';
    }

    /**
     * Background of the panels placed on the banner colour: slightly lighter, or darker when white text needs it.
     *
     * @param string $banner a valid colour
     * @return string the resulting colour
     */
    public static function panel_colour(string $banner): string {
        $lighter = self::tint($banner, 0.08);
        if (self::has_sufficient_contrast($lighter)) {
            return $lighter;
        }
        $darker = '#';
        foreach (str_split(substr(self::normalise_colour($banner) ?? self::DEFAULT_BANNER_COLOUR, 1), 2) as $hex) {
            $darker .= sprintf('%02X', (int)round(hexdec($hex) * 0.82));
        }
        return $darker;
    }

    /**
     * Whether teachers may change the colours of their courses.
     *
     * @return bool
     */
    public static function customisation_allowed(): bool {
        return self::config_flag('allowcustomisation', true);
    }

    /**
     * Whether colours with a poor contrast are rejected.
     *
     * @return bool
     */
    public static function contrast_enforced(): bool {
        return self::config_flag('enforcecontrast', true);
    }

    /**
     * Whether the site banner replaces the course banners.
     *
     * @return bool
     */
    public static function banner_enforced(): bool {
        return self::config_flag('enforcebanner', false);
    }

    /**
     * Reads a yes/no setting of the plugin.
     *
     * @param string $name the setting name
     * @param bool $default the value used when the setting has never been saved
     * @return bool
     */
    protected static function config_flag(string $name, bool $default): bool {
        $value = get_config('format_waypoint', $name);
        return $value === false ? $default : (bool)$value;
    }

    /**
     * Site accent colour.
     *
     * @return string
     */
    public static function get_site_accent(): string {
        return self::normalise_colour((string)get_config('format_waypoint', 'accentcolor')) ?? self::DEFAULT_ACCENT;
    }

    /**
     * Site banner colour.
     *
     * @return string
     */
    public static function get_site_banner_colour(): string {
        return self::normalise_colour((string)get_config('format_waypoint', 'bannercolor')) ?? self::DEFAULT_BANNER_COLOUR;
    }

    /**
     * Accent colour of the course.
     *
     * @return string
     */
    public function get_accent(): string {
        return $this->get_course_colour('accentcolor') ?? self::get_site_accent();
    }

    /**
     * Banner colour of the course.
     *
     * @return string
     */
    public function get_banner_colour(): string {
        return $this->get_course_colour('bannercolor') ?? self::get_site_banner_colour();
    }

    /**
     * Reads a colour from the course options, when the site allows it.
     *
     * @param string $option the option name
     * @return string|null
     */
    protected function get_course_colour(string $option): ?string {
        if (!self::customisation_allowed()) {
            return null;
        }
        $value = $this->format->get_format_options()[$option] ?? '';
        return $value === '' ? null : self::normalise_colour((string)$value);
    }

    /**
     * Banner height of the course.
     *
     * @return string one of the HEIGHT_ constants
     */
    public function get_banner_height(): string {
        $height = $this->format->get_format_options()['bannerheight'] ?? self::HEIGHT_NORMAL;
        $allowed = [self::HEIGHT_NONE, self::HEIGHT_COMPACT, self::HEIGHT_NORMAL, self::HEIGHT_LARGE];
        return in_array($height, $allowed, true) ? $height : self::HEIGHT_NORMAL;
    }

    /**
     * Banner focal position of the course.
     *
     * @return string one of the POSITION_ constants
     */
    public function get_banner_position(): string {
        $position = $this->format->get_format_options()['bannerposition'] ?? self::POSITION_CENTER;
        $allowed = [self::POSITION_CENTER, self::POSITION_TOP, self::POSITION_BOTTOM];
        return in_array($position, $allowed, true) ? $position : self::POSITION_CENTER;
    }

    /**
     * URL of the banner image of the course.
     *
     * @return url|null the URL, or null when no banner must be shown
     */
    public function get_banner_url(): ?url {
        if ($this->get_banner_height() === self::HEIGHT_NONE) {
            return null;
        }
        if (!self::banner_enforced() && $this->format->get_courseid()) {
            $context = context_course::instance($this->format->get_courseid());
            $url = self::get_first_file_url($context->id, \format_waypoint::BANNER_FILEAREA);
            if ($url) {
                return $url;
            }
        }
        return self::get_first_file_url(context_system::instance()->id, \format_waypoint::DEFAULT_BANNER_FILEAREA);
    }

    /**
     * URL of the first file of a banner file area.
     *
     * @param int $contextid the context id
     * @param string $filearea the file area
     * @return url|null
     */
    protected static function get_first_file_url(int $contextid, string $filearea): ?url {
        $files = get_file_storage()->get_area_files($contextid, 'format_waypoint', $filearea, 0, 'sortorder, id', false);
        $file = reset($files);
        if (!$file) {
            return null;
        }
        return url::make_pluginfile_url(
            $file->get_contextid(),
            $file->get_component(),
            $file->get_filearea(),
            $file->get_itemid(),
            $file->get_filepath(),
            $file->get_filename(),
        );
    }

    /**
     * Data used by the interface.
     *
     * @return array
     */
    public function export(): array {
        if ($this->data !== null) {
            return $this->data;
        }
        $accent = $this->get_accent();
        $banner = $this->get_banner_colour();
        $panel = self::panel_colour($banner);
        $bannerurl = $this->get_banner_url();
        $this->data = [
            'accent' => $accent,
            'accentsoft' => self::readable_background($accent, 0.9),
            'accentring' => self::tint($accent, 0.8),
            'accentlight' => self::tint($accent, 0.55),
            'bannercolor' => $banner,
            'bannerpanel' => $panel,
            'bannerlight' => self::readable_tint($accent, 0.55, [$banner, $panel]),
            'bannermuted' => self::readable_tint('#C9CCD4', 0, [$banner, $panel]),
            'bannerurl' => $bannerurl ? $bannerurl->out(false) : null,
            'bannerheight' => $this->get_banner_height(),
            'bannerposition' => $this->get_banner_position(),
        ];
        return $this->data;
    }

    /**
     * Inline CSS custom properties applied to the course container.
     *
     * @return string
     */
    public function get_css_variables(): string {
        $data = $this->export();
        return implode('; ', [
            '--waypoint-accent: ' . $data['accent'],
            '--waypoint-accent-soft: ' . $data['accentsoft'],
            '--waypoint-accent-ring: ' . $data['accentring'],
            '--waypoint-accent-light: ' . $data['accentlight'],
            '--waypoint-banner: ' . $data['bannercolor'],
            '--waypoint-banner-panel: ' . $data['bannerpanel'],
            '--waypoint-banner-light: ' . $data['bannerlight'],
            '--waypoint-banner-muted: ' . $data['bannermuted'],
        ]);
    }
}
