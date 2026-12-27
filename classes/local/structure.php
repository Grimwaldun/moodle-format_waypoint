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

use cm_info;
use course_modinfo;
use section_info;

/**
 * Turns the course sections into the steps of the learning path.
 *
 * A step is a listed section. The general section only becomes a step when it contains activities
 * that track completion, so that the announcements forum alone does not create an empty step.
 * Activities placed in a subsection belong to the step that holds the subsection.
 *
 * @package    format_waypoint
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class structure {
    /**
     * Turns a formatted name into plain text.
     *
     * The names formatted by Moodle are HTML, whereas React and Mustache escape what they display.
     *
     * @param string $html the formatted name
     * @return string the text, on a single line
     */
    public static function plain_text(string $html): string {
        $text = html_entity_decode(strip_tags($html), ENT_QUOTES | ENT_HTML5, 'UTF-8');
        return trim(preg_replace('/\s+/u', ' ', $text));
    }

    /**
     * Sections used as steps, in course order.
     *
     * @param course_modinfo $modinfo the course information
     * @return section_info[] the steps, indexed by section id
     */
    public static function get_steps(course_modinfo $modinfo): array {
        $steps = [];
        foreach ($modinfo->get_listed_section_info_all() as $section) {
            if ($section->sectionnum == 0 && empty(self::get_trackable_cmids($section))) {
                continue;
            }
            $steps[$section->id] = $section;
        }
        return $steps;
    }

    /**
     * Course modules of a step, including the ones of its subsections.
     *
     * The modules that only hold a subsection are replaced by the content of that subsection.
     *
     * @param section_info $section the step
     * @return cm_info[] the modules, in display order
     */
    public static function get_step_cms(section_info $section): array {
        $cms = [];
        foreach ($section->get_sequence_cm_infos() as $cm) {
            if ($cm->deletioninprogress) {
                continue;
            }
            $delegated = $cm->get_delegated_section_info();
            if ($delegated) {
                foreach ($delegated->get_sequence_cm_infos() as $subcm) {
                    if (!$subcm->deletioninprogress && !$subcm->get_delegated_section_info()) {
                        $cms[] = $subcm;
                    }
                }
                continue;
            }
            $cms[] = $cm;
        }
        return $cms;
    }

    /**
     * Whether the completion of a module can be tracked.
     *
     * @param cm_info $cm the course module
     * @return bool
     */
    public static function is_trackable(cm_info $cm): bool {
        global $CFG;
        require_once($CFG->libdir . '/completionlib.php');
        return $cm->completion != COMPLETION_TRACKING_NONE && $cm->visible && !$cm->deletioninprogress;
    }

    /**
     * Ids of the trackable modules of a step.
     *
     * @param section_info $section the step
     * @return int[]
     */
    public static function get_trackable_cmids(section_info $section): array {
        $ids = [];
        foreach (self::get_step_cms($section) as $cm) {
            if (self::is_trackable($cm)) {
                $ids[] = (int)$cm->id;
            }
        }
        return $ids;
    }

    /**
     * Subsections of a step, in display order.
     *
     * Moodle allows a single level of subsections, so a part never holds another part.
     *
     * @param section_info $section the step
     * @return array[] each part as ['section' => section_info, 'cm' => cm_info, 'cms' => cm_info[]]
     */
    public static function get_step_parts(section_info $section): array {
        $parts = [];
        foreach ($section->get_sequence_cm_infos() as $cm) {
            if ($cm->deletioninprogress) {
                continue;
            }
            $delegated = $cm->get_delegated_section_info();
            if (!$delegated) {
                continue;
            }
            $cms = array_values(array_filter(
                $delegated->get_sequence_cm_infos(),
                fn(cm_info $subcm) => !$subcm->deletioninprogress && !$subcm->get_delegated_section_info(),
            ));
            $parts[] = ['section' => $delegated, 'cm' => $cm, 'cms' => $cms];
        }
        return $parts;
    }

    /**
     * Ids of the trackable modules of a part.
     *
     * @param array $part a part, as returned by get_step_parts()
     * @return int[]
     */
    public static function get_part_trackable_cmids(array $part): array {
        $ids = [];
        foreach ($part['cms'] as $cm) {
            if (self::is_trackable($cm)) {
                $ids[] = (int)$cm->id;
            }
        }
        return $ids;
    }
}
