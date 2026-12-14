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

use admin_setting_configcolourpicker;
use format_waypoint\local\branding;

/**
 * Colour picker that rejects the colours on which white text is not readable.
 *
 * @package    format_waypoint
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class setting_colour extends admin_setting_configcolourpicker {
    /**
     * Saves the colour in the #RRGGBB form, after checking its contrast with white text.
     *
     * @param string $data the submitted colour
     * @return string an empty string on success, an error message otherwise
     */
    #[\Override]
    public function write_setting($data) {
        $colour = $this->validate($data);
        if ($colour === false) {
            return get_string('error:invalidcolour', 'format_waypoint');
        }
        if (branding::contrast_enforced() && !branding::has_sufficient_contrast($colour)) {
            return get_string('error:lowcontrast', 'format_waypoint', (object)[
                'ratio' => format_float(branding::contrast_ratio($colour, '#FFFFFF'), 1),
                'minimum' => format_float(branding::MIN_CONTRAST, 1),
            ]);
        }
        return $this->config_write($this->name, $colour) ? '' : get_string('errorsetting', 'admin');
    }

    /**
     * Normalises the colour. Only the #RGB and #RRGGBB forms are accepted.
     *
     * @param string $data the submitted colour
     * @return string|false the colour in the #RRGGBB form, false if it is not valid
     */
    #[\Override]
    protected function validate($data) {
        return branding::normalise_colour((string)$data) ?? false;
    }
}
