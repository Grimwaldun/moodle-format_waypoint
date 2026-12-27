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
 * General section of the course, when it is not a step: welcome text, announcements…
 *
 * @module     format_waypoint/components/GeneralSection
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import type {Step} from '../common/types';
import ActivityList from './ActivityList';
import FormattedContent from './FormattedContent';

interface GeneralSectionProps {
    section: Step;
}

/**
 * Whether the section has a text to read, rather than only links to activities.
 *
 * @param section the general section
 * @returns true when it has a summary or a text
 */
export function hasText(section: Step): boolean {
    return section.summary !== '' || section.activities.some((activity) => !activity.url && activity.content !== '');
}

/**
 * Presents the general section.
 */
export default function GeneralSection({section}: GeneralSectionProps) {
    return (
        <section className="waypoint-panel waypoint-general" aria-labelledby="waypoint-general-title"
            data-region="waypoint-general">
            <h2 id="waypoint-general-title" className="waypoint-kicker">{section.name}</h2>
            {section.summary && <FormattedContent html={section.summary} />}
            {section.activities.length > 0 && <ActivityList activities={section.activities} />}
        </section>
    );
}
