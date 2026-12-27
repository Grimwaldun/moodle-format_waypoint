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
import {useState} from 'react';
import {initialPart, showsParts} from '../common/parts';
import type {Step, SubsectionDisplay} from '../common/types';
import ActivityList from './ActivityList';
import FormattedContent from './FormattedContent';
import Icon from './Icon';
import PartPath from './PartPath';

interface CurrentStepProps {
    step: Step;
    focusmode: boolean;
    display?: SubsectionDisplay;
    showStats?: boolean;
}

/**
 * Renders the activities of the current step.
 */
export default function CurrentStep({step, focusmode, display = 'merged', showStats = false}: CurrentStepProps) {
    const t = useStrings();
    const [part, setPart] = useState(() => initialPart(step.parts));
    const smallpath = display === 'steps' && showsParts(step, display);
    const direct = step.activities.filter((activity) => activity.partid === 0);

    let list;
    if (step.activities.length === 0 && step.parts.length === 0) {
        list = <p className="waypoint-empty">{t('ui:noactivities')}</p>;
    } else if (smallpath) {
        list = (
            <>
                {direct.length > 0 && <ActivityList activities={direct} />}
                <PartPath parts={step.parts} selected={part} onSelect={setPart} showStats={showStats} />
                <ActivityList activities={step.activities} parts={step.parts} display={display} showStats={showStats}
                    onlyPart={part} />
            </>
        );
    } else {
        list = <ActivityList activities={step.activities} parts={step.parts} display={display} showStats={showStats} />;
    }

    return (
        <section className="waypoint-panel waypoint-current" aria-labelledby="waypoint-current-title"
            data-region="waypoint-current">
            <div className="waypoint-section-header">
                <div>
                    <p className="waypoint-kicker">{t('ui:currentstep')}</p>
                    <h2 id="waypoint-current-title" className="waypoint-section-title">{step.name}</h2>
                </div>
                {focusmode && (
                    <a className="waypoint-secondary-button" href={step.focusurl} data-action="waypoint-focus">
                        <Icon name="focus" />
                        {t('ui:focusmodeopen')}
                    </a>
                )}
            </div>
            {step.summary && <FormattedContent html={step.summary} />}
            {list}
        </section>
    );
}
