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
 * Text written by the teachers, already formatted and cleaned by the server.
 *
 * @module     format_waypoint/components/FormattedContent
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useEffect, useRef} from 'react';
import {requireAsync} from '@moodle/lms/core/amd';

interface FormattedContentProps {
    /** HTML returned by format_text(). */
    html: string;
}

interface FilterEvents {
    notifyFilterContentUpdated: (nodes: Element[]) => void;
}

/**
 * Shows the text, and lets the filters (equations, media players…) process it.
 */
export default function FormattedContent({html}: FormattedContentProps) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        requireAsync<FilterEvents>('core_filters/events')
            .then((events) => {
                if (ref.current) {
                    events.notifyFilterContentUpdated([ref.current]);
                }
                return;
            })
            .catch(() => {
                // The text stays readable without the filters.
            });
    }, [html]);

    return <div ref={ref} className="waypoint-content" dangerouslySetInnerHTML={{__html: html}} />;
}
