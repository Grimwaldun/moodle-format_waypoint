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
 * Activity list of a step, grouped by part when the step has subsections.
 *
 * @module     format_waypoint/components/ActivityList
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useId, useState} from 'react';
import {groupActivities, type ActivityGroup} from '../common/parts';
import {useStrings} from '../common/strings';
import type {Activity, Part, SubsectionDisplay} from '../common/types';
import CompletionButton from './CompletionButton';
import FormattedContent from './FormattedContent';
import Icon from './Icon';

interface ActivityListProps {
    activities: Activity[];
    /** Parts of the step. */
    parts?: Part[];
    /** How the subsections are displayed. */
    display?: SubsectionDisplay;
    /** Show the completion rate of each part, for the users who follow the progress of the learners. */
    showStats?: boolean;
    /** Only list the activities of this part. */
    onlyPart?: number | null;
    /** Called when an activity is picked, instead of following its link. */
    onSelect?: (index: number) => void;
    selected?: number;
}

type Translate = ReturnType<typeof useStrings>;

/**
 * Text describing the completion of an activity, for assistive technologies.
 *
 * @param activity the activity
 * @param t the translator
 * @returns the description
 */
function completionLabel(activity: Activity, t: Translate): string {
    switch (activity.completion) {
        case 'complete':
            return t('ui:completed');
        case 'failed':
            return t('ui:failed');
        case 'incomplete':
            return t('ui:todo');
        default:
            return '';
    }
}

interface ItemsProps {
    items: ActivityGroup['items'];
    onSelect?: (index: number) => void;
    selected?: number;
    id?: string;
}

/**
 * Renders a list of activities.
 */
function Items({items, onSelect, selected, id}: ItemsProps) {
    const t = useStrings();
    return (
        <ol className="waypoint-activity-list" id={id}>
            {items.map(({activity, index}) => {
                const label = completionLabel(activity, t);
                const classes = [
                    'waypoint-activity',
                    `waypoint-activity-${activity.completion}`,
                    activity.next ? 'waypoint-activity-next' : '',
                    selected === index ? 'waypoint-activity-selected' : '',
                ].filter(Boolean).join(' ');
                const classNames = activity.url ? classes : `${classes} waypoint-activity-text`;
                // A text has no page to open: outside the outline of the focus mode, it is shown instead of its name.
                if (!onSelect && !activity.url && activity.content) {
                    return (
                        <li key={activity.id} className={classNames} data-region="waypoint-activity" data-cmid={activity.id}>
                            <FormattedContent html={activity.content} />
                            <CompletionButton activity={activity} />
                        </li>
                    );
                }
                const content = (
                    <>
                        <span className="waypoint-activity-state" aria-hidden="true">
                            {activity.completion === 'complete' && <Icon name="check" size={14} />}
                        </span>
                        <img className="waypoint-activity-icon" src={activity.iconurl} alt="" width={20} height={20} />
                        <span className="waypoint-activity-type">{activity.modfullname}</span>
                        <span className="waypoint-activity-name">{activity.name}</span>
                        {label && <span className="visually-hidden">{label}</span>}
                    </>
                );
                let link;
                if (onSelect) {
                    link = (
                        <button
                            type="button"
                            className="waypoint-activity-link"
                            onClick={() => onSelect(index)}
                            aria-current={selected === index ? 'true' : undefined}
                        >
                            {content}
                        </button>
                    );
                } else if (activity.url) {
                    link = <a className="waypoint-activity-link" href={activity.url}>{content}</a>;
                } else {
                    link = <span className="waypoint-activity-link">{content}</span>;
                }
                return (
                    <li key={activity.id} className={classNames} data-region="waypoint-activity" data-cmid={activity.id}>
                        {link}
                        {!onSelect && activity.content && <FormattedContent html={activity.content} />}
                        {!onSelect && activity.availability && (
                            <p className="waypoint-activity-availability">{activity.availability}</p>
                        )}
                    </li>
                );
            })}
        </ol>
    );
}

interface PartGroupProps {
    group: ActivityGroup & {part: Part};
    showStats: boolean;
    forceOpen: boolean;
    onSelect?: (index: number) => void;
    selected?: number;
}

/**
 * Renders a part: a header that opens and closes its activities.
 */
function PartGroup({group, showStats, forceOpen, onSelect, selected}: PartGroupProps) {
    const t = useStrings();
    const listId = useId();
    const {part, items} = group;
    const locked = part.status === 'locked';
    const holdsFocus = items.some(({activity, index}) => activity.next || index === selected);
    const [open, setOpen] = useState(part.status === 'current' || holdsFocus);
    const expanded = !locked && (open || forceOpen);

    const header = (
        <>
            {!forceOpen && locked && <Icon name="lock" size={16} />}
            {!forceOpen && !locked && <Icon name={expanded ? 'chevron-down' : 'chevron-right'} size={16} />}
            <span className="waypoint-part-name">{part.name}</span>
            {showStats && part.completionrate !== null && (
                <span className="waypoint-part-rate">{t('ui:partcompletionrate', part.completionrate)}</span>
            )}
            {!locked && part.total > 0 && (
                <span className="waypoint-part-progress">{part.completed}/{part.total}</span>
            )}
            {part.status === 'done' && <span className="waypoint-part-check"><Icon name="check" size={14} /></span>}
        </>
    );

    return (
        <div
            className={`waypoint-part waypoint-part-${part.status}`}
            data-region="waypoint-part"
            data-partid={part.id}
            data-status={part.status}
        >
            {locked || forceOpen ? (
                <div className="waypoint-part-header">{header}</div>
            ) : (
                <button
                    type="button"
                    className="waypoint-part-header"
                    aria-expanded={expanded}
                    aria-controls={listId}
                    onClick={() => setOpen(!expanded)}
                >
                    {header}
                </button>
            )}
            {locked && part.availability && <p className="waypoint-part-availability">{part.availability}</p>}
            {expanded && <Items items={items} onSelect={onSelect} selected={selected} id={listId} />}
        </div>
    );
}

/**
 * Renders the activities of a step with their completion state.
 */
export default function ActivityList({
    activities, parts = [], display = 'merged', showStats = false, onlyPart = null, onSelect, selected,
}: ActivityListProps) {
    const groups = groupActivities(activities, parts, display)
        .filter((group) => onlyPart === null || group.part?.id === onlyPart);

    if (groups.length === 1 && groups[0].part === null) {
        return <Items items={groups[0].items} onSelect={onSelect} selected={selected} />;
    }
    return (
        <div className="waypoint-groups">
            {groups.map((group) => (group.part
                ? (
                    <PartGroup
                        key={group.part.id}
                        group={group as ActivityGroup & {part: Part}}
                        showStats={showStats}
                        forceOpen={onlyPart !== null}
                        onSelect={onSelect}
                        selected={selected}
                    />
                )
                : <Items key={`direct-${group.items[0]?.index}`} items={group.items} onSelect={onSelect} selected={selected} />
            ))}
        </div>
    );
}
