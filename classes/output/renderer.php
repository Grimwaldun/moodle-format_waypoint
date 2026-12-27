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

namespace format_waypoint\output;

use core_courseformat\output\section_renderer;
use core\navigation\output\more_menu;
use format_waypoint\local\branding;
use format_waypoint\local\hook_callbacks;
use format_waypoint\local\structure;
use format_waypoint\output\courseformat\content;

/**
 * Renderer of the Waypoint course format.
 *
 * @package    format_waypoint
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class renderer extends section_renderer {
    /**
     * Renders the course content.
     *
     * In editing mode the standard course editor is used, below the course banner, so that every core
     * editing feature keeps working. Otherwise the learning path is rendered.
     *
     * @param content $widget the content widget
     * @return string the HTML
     */
    public function render_content(content $widget): string {
        $format = $widget->get_format();

        if ($this->page->user_is_editing()) {
            $editor = $this->render_from_template(
                $widget->get_template_name($this),
                $widget->export_for_template($this),
            );
            $branding = new branding($format);
            return $this->render_from_template('format_waypoint/editingheader', [
                'cssvariables' => $branding->get_css_variables(),
                'branding' => $branding->export(),
                'coursename' => structure::plain_text(format_string($format->get_course()->fullname)),
            ]) . $editor;
        }

        global $USER;
        $pathway = new pathway($format, (int)$USER->id, $format->get_sectionid(), $this->export_secondary_navigation());
        return $this->render($pathway);
    }

    /**
     * Exports the secondary navigation, shown below the hero instead of above the course content.
     *
     * @return array|null the more menu data, or null when the theme renders the secondary navigation itself
     */
    protected function export_secondary_navigation(): ?array {
        if (!hook_callbacks::is_pathway_page($this->page) || $this->page->has_secondary_navigation()) {
            return null;
        }
        $moremenu = new more_menu($this->page->secondarynav, 'nav-tabs', true, $this->page->has_tablist_secondary_navigation());
        return $moremenu->export_for_template($this) ?: null;
    }

    /**
     * Renders the learning path.
     *
     * @param pathway $pathway the learning path
     * @return string the HTML
     */
    public function render_pathway(pathway $pathway): string {
        return $this->render_from_template($pathway->get_template_name($this), $pathway->export_for_template($this));
    }

    #[\Override]
    public function section_title($section, $course) {
        return $this->render(course_get_format($course)->inplace_editable_render_section_name($section));
    }

    #[\Override]
    public function section_title_without_link($section, $course) {
        return $this->render(course_get_format($course)->inplace_editable_render_section_name($section, false));
    }
}
