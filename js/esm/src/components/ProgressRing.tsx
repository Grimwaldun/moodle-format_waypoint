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
 * Circular progress indicator.
 *
 * @module     format_waypoint/components/ProgressRing
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

interface ProgressRingProps {
    percentage: number;
    label: string;
    caption: string;
    size?: number;
}

/**
 * Draws the share of the course already completed.
 */
export default function ProgressRing({percentage, label, caption, size = 152}: ProgressRingProps) {
    const stroke = 14;
    const radius = (size - stroke) / 2;
    const circumference = 2 * Math.PI * radius;
    const value = Math.max(0, Math.min(100, percentage));
    const centre = size / 2;

    return (
        <div className="waypoint-ring" role="img" aria-label={label}>
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true" focusable="false">
                <circle className="waypoint-ring-track" cx={centre} cy={centre} r={radius} strokeWidth={stroke} fill="none" />
                <circle
                    className="waypoint-ring-value"
                    cx={centre}
                    cy={centre}
                    r={radius}
                    strokeWidth={stroke}
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${(circumference * value) / 100} ${circumference}`}
                    transform={`rotate(-90 ${centre} ${centre})`}
                />
            </svg>
            <span className="waypoint-ring-text">
                <span className="waypoint-ring-value-text">{value}&nbsp;%</span>
                <span className="waypoint-ring-caption">{caption}</span>
            </span>
        </div>
    );
}
