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
 * Focus mode: the activities of one step, one at a time.
 *
 * Moving from one activity to the next inside the activities themselves is handled by the core linear navigation.
 *
 * @module     format_waypoint/components/FocusView
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useState} from 'react';
import {useStrings} from '../common/strings';
import {showsParts} from '../common/parts';
import type {Activity, Step, SubsectionDisplay} from '../common/types';
import ActivityList from './ActivityList';
import CompletionButton from './CompletionButton';
import FormattedContent from './FormattedContent';
import Icon from './Icon';
import PartPath from './PartPath';

interface FocusViewProps {
    step: Step;
    /** Part to open first, when the page is the one of a subsection. */
    partid?: number;
    nextStep: Step | null;
    backurl: string;
    display?: SubsectionDisplay;
    showStats?: boolean;
}

/**
 * Index of the activity shown first: the next activity to do, otherwise the first incomplete one.
 *
 * @param activities the activities of the step
 * @param partid the part to look into first, if any
 * @returns the index
 */
export function initialIndex(activities: Activity[], partid = 0): number {
    const inpart = activities.filter((activity) => activity.partid === partid);
    if (partid && inpart.length > 0) {
        return activities.indexOf(inpart[initialIndex(inpart)]);
    }
    const next = activities.findIndex((activity) => activity.next);
    if (next >= 0) {
        return next;
    }
    const incomplete = activities.findIndex((activity) => activity.tracked && activity.completion !== 'complete');
    return incomplete >= 0 ? incomplete : 0;
}

/**
 * Renders the focus mode of a step.
 */
export default function FocusView({
    step, partid = 0, nextStep, backurl, display = 'merged', showStats = false,
}: FocusViewProps) {
    const t = useStrings();
    const [index, setIndex] = useState(() => initialIndex(step.activities, partid));
    const activity = step.activities[index] ?? null;
    const isLast = index >= step.activities.length - 1;
    const smallpath = display === 'steps' && showsParts(step, display);
    // In the small path, picking a part opens its first activity.
    const openPart = (id: number) => {
        const first = step.activities.findIndex((item) => item.partid === id);
        if (first >= 0) {
            setIndex(first);
        }
    };

    return (
        <div className="waypoint-focus" data-region="waypoint-focus">
            <div className="waypoint-focus-header">
                <a className="waypoint-secondary-button" href={backurl} data-action="waypoint-focus-back">
                    <Icon name="arrow-left" />
                    {t('ui:focusback')}
                </a>
                <div className="waypoint-focus-title">
                    {step.number > 0 && <span className="waypoint-kicker">{t('ui:stepof', step.number)}</span>}
                    <h2 className="waypoint-section-title">{step.name}</h2>
                    {smallpath ? (
                        <PartPath parts={step.parts} selected={activity?.partid ?? 0} onSelect={openPart}
                            showStats={showStats} />
                    ) : (
                        <ol className="waypoint-segments" aria-label={t('ui:stepcompletion',
                            {name: step.name, percentage: step.percentage})}>
                            {step.activities.map((item, position) => (
                                <li
                                    key={item.id}
                                    className={`waypoint-segment waypoint-segment-${item.completion}${position === index
                                        ? ' waypoint-segment-selected' : ''}`}
                                />
                            ))}
                        </ol>
                    )}
                </div>
            </div>
            {step.summary && <div className="waypoint-focus-summary"><FormattedContent html={step.summary} /></div>}
            <div className="waypoint-focus-body">
                <nav className="waypoint-focus-outline" aria-label={step.name}>
                    <ActivityList activities={step.activities} parts={step.parts} display={display}
                        showStats={showStats} onSelect={setIndex} selected={index} />
                </nav>
                <div className="waypoint-focus-main">
                    {activity ? (
                        <article className="waypoint-focus-card" data-region="waypoint-focus-activity" aria-live="polite">
                            <span className="waypoint-chip">{activity.modfullname}</span>
                            {/* The name of a text is the beginning of the text. */}
                            <h3 className={activity.url || !activity.content ? 'waypoint-focus-activity-name' : 'visually-hidden'}>
                                {activity.name}
                            </h3>
                            <p className="waypoint-focus-state">
                                {activity.completion === 'complete' && t('ui:completed')}
                                {activity.completion === 'incomplete' && t('ui:todo')}
                                {activity.completion === 'failed' && t('ui:failed')}
                                {!activity.available && ` ${activity.availability || t('ui:availabilitynote')}`}
                            </p>
                            {activity.content && <FormattedContent key={activity.id} html={activity.content} />}
                            <div className="waypoint-focus-actions">
                                {activity.url && (
                                    <a className="waypoint-primary-button" href={activity.url}
                                        data-action="waypoint-open-activity">
                                        {t('ui:openactivity')}
                                        <Icon name="arrow-right" />
                                    </a>
                                )}
                                <CompletionButton key={activity.id} activity={activity} />
                            </div>
                        </article>
                    ) : (
                        <p className="waypoint-empty">{t('ui:noactivities')}</p>
                    )}
                </div>
            </div>
            <div className="waypoint-focus-footer">
                <button
                    type="button"
                    className="waypoint-secondary-button"
                    onClick={() => setIndex(Math.max(0, index - 1))}
                    disabled={index === 0}
                    data-action="waypoint-focus-previous"
                >
                    <Icon name="arrow-left" />
                    {t('ui:focusprevious')}
                </button>
                {isLast && nextStep && nextStep.status !== 'locked' ? (
                    <a className="waypoint-primary-button" href={nextStep.focusurl} data-action="waypoint-focus-nextstep">
                        {t('ui:openstep', nextStep.name)}
                        <Icon name="arrow-right" />
                    </a>
                ) : (
                    <button
                        type="button"
                        className="waypoint-primary-button"
                        onClick={() => setIndex(Math.min(step.activities.length - 1, index + 1))}
                        disabled={isLast}
                        data-action="waypoint-focus-next"
                    >
                        {t('ui:focusnext')}
                        <Icon name="arrow-right" />
                    </button>
                )}
            </div>
        </div>
    );
}
