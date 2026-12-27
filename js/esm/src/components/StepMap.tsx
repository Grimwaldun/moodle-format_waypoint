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
 * Map of the steps, as a path or as a grid.
 *
 * @module     format_waypoint/components/StepMap
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useState} from 'react';
import {useStrings} from '../common/strings';
import type {Layout, Step, SubsectionDisplay} from '../common/types';
import StepCard from './StepCard';

interface StepMapProps {
    steps: Step[];
    layout: Layout;
    showStats: boolean;
    display?: SubsectionDisplay;
}

/**
 * Renders the steps and lets the user switch between the two layouts.
 */
export default function StepMap({steps, layout, showStats, display = 'merged'}: StepMapProps) {
    const t = useStrings();
    const [current, setCurrent] = useState<Layout>(layout);
    const layouts: Layout[] = ['path', 'grid'];

    return (
        <section className="waypoint-map" aria-labelledby="waypoint-map-title" data-region="waypoint-map">
            <div className="waypoint-section-header">
                <div>
                    <h2 id="waypoint-map-title" className="waypoint-section-title">{t('ui:pathway')}</h2>
                    {steps.some((step) => step.status === 'locked') && (
                        <p className="waypoint-section-subtitle">{t('ui:nextstep')}</p>
                    )}
                </div>
                <div className="waypoint-toggle" role="group" aria-label={t('ui:viewlayout')}>
                    {layouts.map((value) => (
                        <button
                            key={value}
                            type="button"
                            className="waypoint-toggle-button"
                            aria-pressed={current === value}
                            onClick={() => setCurrent(value)}
                            data-action={`waypoint-layout-${value}`}
                        >
                            {t(value === 'path' ? 'ui:layoutpath' : 'ui:layoutgrid')}
                        </button>
                    ))}
                </div>
            </div>
            {steps.length === 0
                ? <p className="waypoint-empty">{t('ui:noactivities')}</p>
                : (
                    <ol className={`waypoint-steps waypoint-steps-${current}`}>
                        {steps.map((step, index) => (
                            <StepCard
                                key={step.id}
                                step={step}
                                previous={index > 0 ? steps[index - 1].status : null}
                                next={index < steps.length - 1 ? steps[index + 1].status : null}
                                showStats={showStats}
                                display={display}
                            />
                        ))}
                    </ol>
                )}
        </section>
    );
}
