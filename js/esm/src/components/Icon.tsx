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
 * Inline icons. They are decorative: the text next to them always carries the meaning.
 *
 * @module     format_waypoint/components/Icon
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/** Names of the available icons. */
export type IconName = 'check' | 'lock' | 'play' | 'arrow-left' | 'arrow-right' | 'clock' | 'alert' | 'users' | 'focus'
    | 'chevron-down' | 'chevron-right';

const PATHS: Record<IconName, string> = {
    'check': 'M20 6 9 17l-5-5',
    'lock': 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4',
    'play': 'M8 5v14l11-7z',
    'arrow-left': 'M15 18l-6-6 6-6',
    'arrow-right': 'M9 18l6-6-6-6',
    'clock': 'M12 7v5l3 2M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z',
    'alert': 'M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01',
    'users': 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'
        + 'M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
    'focus': 'M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4',
    'chevron-down': 'M6 9l6 6 6-6',
    'chevron-right': 'M9 6l6 6-6 6',
};

interface IconProps {
    name: IconName;
    size?: number;
}

/**
 * Draws a stroke icon.
 */
export default function Icon({name, size = 18}: IconProps) {
    const filled = name === 'play';
    return (
        <svg
            className={`waypoint-icon waypoint-icon-${name}`}
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill={filled ? 'currentColor' : 'none'}
            stroke={filled ? 'none' : 'currentColor'}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
        >
            <path d={PATHS[name]} />
        </svg>
    );
}
