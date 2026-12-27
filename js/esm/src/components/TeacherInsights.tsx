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
 * Progress of the learners, for the users who can follow it.
 *
 * @module     format_waypoint/components/TeacherInsights
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useStrings} from '../common/strings';
import type {Step} from '../common/types';
import Icon from './Icon';

interface TeacherInsightsProps {
    students: number;
    steps: Step[];
}

/**
 * Summarises the progress of the learners and points at the drop-off steps.
 */
export default function TeacherInsights({students, steps}: TeacherInsightsProps) {
    const t = useStrings();
    const dropoffs = steps.filter((step) => step.dropoff);

    return (
        <section className="waypoint-panel waypoint-insights" aria-labelledby="waypoint-insights-title"
            data-region="waypoint-insights">
            <h2 id="waypoint-insights-title" className="waypoint-kicker">{t('ui:teacherinsights')}</h2>
            <p className="waypoint-insights-students">
                <Icon name="users" /> {students === 1 ? t('ui:studentsenrolledone') : t('ui:studentsenrolled', students)}
            </p>
            {dropoffs.map((step) => (
                <div key={step.id} className="waypoint-alert" data-region="waypoint-dropoff">
                    <Icon name="alert" />
                    <div>
                        <strong>{t('ui:dropoff')}</strong>
                        <span>{t('ui:dropoffdesc', step.name)}</span>
                    </div>
                </div>
            ))}
        </section>
    );
}
