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
 * Activity list of a step.
 *
 * @module     format_waypoint/components/ActivityList
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useStrings} from '../common/strings';
import type {Activity} from '../common/types';
import Icon from './Icon';

interface ActivityListProps {
    activities: Activity[];
    /** Called when an activity is picked, instead of following its link. */
    onSelect?: (index: number) => void;
    selected?: number;
}

/**
 * Text describing the completion of an activity, for assistive technologies.
 *
 * @param activity the activity
 * @param t the translator
 * @returns the description
 */
function completionLabel(activity: Activity, t: ReturnType<typeof useStrings>): string {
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

/**
 * Renders the activities of a step with their completion state.
 */
export default function ActivityList({activities, onSelect, selected}: ActivityListProps) {
    const t = useStrings();

    return (
        <ol className="waypoint-activity-list">
            {activities.map((activity, index) => {
                const label = completionLabel(activity, t);
                const classes = [
                    'waypoint-activity',
                    `waypoint-activity-${activity.completion}`,
                    activity.next ? 'waypoint-activity-next' : '',
                    selected === index ? 'waypoint-activity-selected' : '',
                ].filter(Boolean).join(' ');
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
                    <li key={activity.id} className={classes} data-region="waypoint-activity" data-cmid={activity.id}>
                        {link}
                    </li>
                );
            })}
        </ol>
    );
}
