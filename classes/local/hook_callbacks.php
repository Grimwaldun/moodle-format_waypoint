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

use core\hook\output\before_http_headers;
use moodle_page;

/**
 * Hook callbacks of the Waypoint course format.
 *
 * @package    format_waypoint
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class hook_callbacks {
    /** @var string Body class of the pages showing the learning path. */
    public const BODY_CLASS = 'format-waypoint-pathway';

    /**
     * Whether the page shows the learning path with its hero, rather than the editor or the focus mode.
     *
     * On these pages the hero replaces the context header, and the secondary navigation is rendered
     * by the format right after the hero instead of by the theme.
     *
     * @param moodle_page $page the page
     * @return bool
     */
    public static function is_pathway_page(moodle_page $page): bool {
        return $page->pagetype === 'course-view-waypoint'
            && ($page->course->format ?? '') === 'waypoint'
            && !$page->user_is_editing()
            && $page->url->get_param('section') === null;
    }

    /**
     * Moves the secondary navigation below the hero and hides the context header on the learning path.
     *
     * @param before_http_headers $hook the hook
     */
    public static function before_http_headers(before_http_headers $hook): void {
        $page = $hook->renderer->get_page();
        if (during_initial_install() || !self::is_pathway_page($page)) {
            return;
        }
        $page->add_body_class(self::BODY_CLASS);
        $page->set_secondary_navigation(false);
    }
}
