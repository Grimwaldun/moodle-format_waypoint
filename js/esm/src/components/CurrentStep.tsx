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
 * Detail of the step the user is working on.
 *
 * @module     format_waypoint/components/CurrentStep
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useStrings} from '../common/strings';
import type {Step} from '../common/types';
import ActivityList from './ActivityList';
import Icon from './Icon';

interface CurrentStepProps {
    step: Step;
    focusmode: boolean;
}

/**
 * Renders the activities of the current step.
 */
export default function CurrentStep({step, focusmode}: CurrentStepProps) {
    const t = useStrings();

    return (
        <section className="waypoint-panel waypoint-current" aria-labelledby="waypoint-current-title"
            data-region="waypoint-current">
            <div className="waypoint-section-header">
                <div>
                    <p className="waypoint-kicker">{t('ui:currentstep')}</p>
                    <h3 id="waypoint-current-title" className="waypoint-section-title">{step.name}</h3>
                </div>
                {focusmode && (
                    <a className="waypoint-secondary-button" href={step.focusurl} data-action="waypoint-focus">
                        <Icon name="focus" />
                        {t('ui:focusmodeopen')}
                    </a>
                )}
            </div>
            {step.activities.length > 0
                ? <ActivityList activities={step.activities} />
                : <p className="waypoint-empty">{t('ui:noactivities')}</p>}
        </section>
    );
}
