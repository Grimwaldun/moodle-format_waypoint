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
 * One step of the map.
 *
 * @module     format_waypoint/components/StepCard
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useStrings} from '../common/strings';
import {segmentsOf, showsParts} from '../common/parts';
import type {Step, StepStatus, SubsectionDisplay} from '../common/types';
import Icon from './Icon';

interface StepCardProps {
    step: Step;
    /** Status of the previous step, used to colour the connector on the left. */
    previous: StepStatus | null;
    /** Status of the next step, used to colour the connector on the right. */
    next: StepStatus | null;
    showStats: boolean;
    /** How the subsections are displayed. */
    display?: SubsectionDisplay;
}

const STATUS_STRINGS: Record<StepStatus, string> = {
    done: 'ui:statusdone',
    current: 'ui:statuscurrent',
    available: 'ui:statusavailable',
    locked: 'ui:statuslocked',
};

/**
 * Colour class of the connector between two steps.
 *
 * @param from the status of the step on the left
 * @param to the status of the step on the right
 * @returns the modifier of the connector
 */
export function connectorState(from: StepStatus | null, to: StepStatus | null): string {
    if (from === null || to === null) {
        return 'none';
    }
    if (from === 'locked' || to === 'locked') {
        return 'locked';
    }
    return from === 'done' ? 'done' : 'active';
}

/**
 * Progress bar of a step: one segment per part when the parts are shown, a single bar otherwise.
 */
function StepProgress({step, segments}: {step: Step; segments: ReturnType<typeof segmentsOf>}) {
    const t = useStrings();
    return (
        <>
            {segments.length > 0 && (
                <span
                    className="waypoint-step-segments"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={step.percentage}
                    aria-label={t('ui:stepcompletion', {name: step.name, percentage: step.percentage})}
                    data-region="waypoint-segments"
                >
                    {segments.map((segment) => (
                        <span
                            key={segment.key}
                            className={`waypoint-segment-bar waypoint-segment-${segment.status}`}
                            style={{flexGrow: segment.total}}
                            title={segment.part?.name}
                        >
                            <span style={{width: `${Math.round((100 * segment.completed) / segment.total)}%`}} />
                        </span>
                    ))}
                </span>
            )}
            {segments.length === 0 && step.total > 0 && (
                <span
                    className="waypoint-step-bar"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={step.percentage}
                    aria-label={t('ui:stepcompletion', {name: step.name, percentage: step.percentage})}
                >
                    <span style={{width: `${step.percentage}%`}} />
                </span>
            )}
        </>
    );
}

/**
 * Renders a step card with its node on the path.
 */
export default function StepCard({step, previous, next, showStats, display = 'merged'}: StepCardProps) {
    const t = useStrings();
    const status = t(STATUS_STRINGS[step.status]);
    const parts = showsParts(step, display);
    const segments = parts ? segmentsOf(step) : [];
    const name = step.status === 'locked'
        ? <span className="waypoint-step-name">{step.name}</span>
        : <a className="waypoint-step-name stretched-link" href={step.url}>{step.name}</a>;

    return (
        <li
            className={`waypoint-step waypoint-step-${step.status}`}
            data-region="waypoint-step"
            data-stepid={step.id}
            data-status={step.status}
            aria-current={step.status === 'current' ? 'step' : undefined}
        >
            <div className="waypoint-step-track" aria-hidden="true">
                <span className={`waypoint-connector waypoint-connector-${connectorState(previous, step.status)}`} />
                <span className="waypoint-node">
                    {step.status === 'done' && <Icon name="check" />}
                    {step.status === 'locked' && <Icon name="lock" size={16} />}
                    {(step.status === 'current' || step.status === 'available') && <span>{step.number}</span>}
                </span>
                <span className={`waypoint-connector waypoint-connector-${connectorState(step.status, next)}`} />
            </div>
            <div className="waypoint-step-card position-relative">
                <span className="waypoint-step-kicker">{t('ui:stepof', step.number)}</span>
                {name}
                <span className="waypoint-step-meta">
                    {parts && <>{step.parts.length === 1 ? t('ui:partcount') : t('ui:partscount', step.parts.length)} · </>}
                    {step.activitycount === 1 ? t('ui:activitycount') : t('ui:activitiescount', step.activitycount)}
                    {step.duration && <> · <Icon name="clock" size={14} /> {step.duration}</>}
                </span>
                <StepProgress step={step} segments={segments} />
                <span className="waypoint-step-status">
                    {status}{step.status === 'current' && step.total > 0 ? ` · ${step.percentage} %` : ''}
                </span>
                {step.status === 'locked' && step.availability && (
                    <span className="waypoint-step-availability">{step.availability}</span>
                )}
                {showStats && step.completionrate !== null && (
                    <span className={`waypoint-step-rate${step.dropoff ? ' waypoint-step-rate-dropoff' : ''}`}>
                        <Icon name="users" size={14} /> {t('ui:completionrate', step.completionrate)}
                    </span>
                )}
            </div>
        </li>
    );
}
