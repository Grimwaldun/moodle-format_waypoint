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
 * Small path made of the parts of a step, used when the subsections are displayed as a small path.
 *
 * @module     format_waypoint/components/PartPath
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useStrings} from '../common/strings';
import type {Part} from '../common/types';
import {connectorState} from './StepCard';
import Icon from './Icon';

interface PartPathProps {
    parts: Part[];
    selected: number;
    onSelect: (partid: number) => void;
    showStats?: boolean;
}

/**
 * Renders the parts of a step as milestones. Picking a milestone shows its activities.
 */
export default function PartPath({parts, selected, onSelect, showStats = false}: PartPathProps) {
    const t = useStrings();

    return (
        <ol className="waypoint-partpath" aria-label={t('ui:partslabel')} data-region="waypoint-partpath">
            {parts.map((part, index) => {
                const previous = index > 0 ? parts[index - 1].status : null;
                const next = index < parts.length - 1 ? parts[index + 1].status : null;
                const locked = part.status === 'locked';
                const label = (
                    <>
                        <span className="waypoint-partpath-name">{part.name}</span>
                        <span className="waypoint-partpath-meta">
                            {locked ? t('ui:statuslocked') : `${part.completed}/${part.total}`}
                            {showStats && part.completionrate !== null
                                ? ` · ${t('ui:partcompletionrate', part.completionrate)}` : ''}
                        </span>
                    </>
                );
                return (
                    <li
                        key={part.id}
                        className={`waypoint-partpath-item waypoint-step-${part.status}${selected === part.id
                            ? ' waypoint-partpath-selected' : ''}`}
                        data-partid={part.id}
                        data-status={part.status}
                    >
                        <div className="waypoint-step-track" aria-hidden="true">
                            <span className={`waypoint-connector waypoint-connector-${connectorState(previous, part.status)}`} />
                            <span className="waypoint-node waypoint-node-small">
                                {part.status === 'done' && <Icon name="check" size={14} />}
                                {locked && <Icon name="lock" size={12} />}
                                {!locked && part.status !== 'done' && <span>{index + 1}</span>}
                            </span>
                            <span className={`waypoint-connector waypoint-connector-${connectorState(part.status, next)}`} />
                        </div>
                        {locked ? (
                            <div className="waypoint-partpath-label">
                                {label}
                                {part.availability && <span className="waypoint-partpath-lock">{part.availability}</span>}
                            </div>
                        ) : (
                            <button
                                type="button"
                                className="waypoint-partpath-label"
                                aria-pressed={selected === part.id}
                                onClick={() => onSelect(part.id)}
                            >
                                {label}
                            </button>
                        )}
                    </li>
                );
            })}
        </ol>
    );
}
