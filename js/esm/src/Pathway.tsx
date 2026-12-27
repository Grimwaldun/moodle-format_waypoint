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
 * Root component of the Waypoint course format.
 *
 * Mounted automatically via data-react-component="@moodle/lms/format_waypoint/Pathway" by core/react_autoinit.
 *
 * @module     format_waypoint/Pathway
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useMemo, type CSSProperties} from 'react';
import Nav from '@moodle/lms/core/nav/Nav';
import {translator} from './common/format';
import {StringsContext} from './common/strings';
import type {PathwayProps} from './common/types';
import Banner from './components/Banner';
import BadgesPanel from './components/BadgesPanel';
import CurrentStep from './components/CurrentStep';
import ErrorBoundary from './components/ErrorBoundary';
import FocusView from './components/FocusView';
import GeneralSection, {hasText} from './components/GeneralSection';
import Hero from './components/Hero';
import StepMap from './components/StepMap';
import TeacherInsights from './components/TeacherInsights';

/**
 * Renders the learning path, or plain links to its steps if the interface fails.
 */
export default function Pathway(props: PathwayProps) {
    const fallback = (
        <ol className="waypoint-error-steps">
            {props.steps.map((step) => (
                <li key={step.id}>{step.status === 'locked' ? step.name : <a href={step.url}>{step.name}</a>}</li>
            ))}
        </ol>
    );
    return <ErrorBoundary fallback={fallback}><PathwayContent {...props} /></ErrorBoundary>;
}

/**
 * Renders the learning path, or the focus mode of one step.
 */
function PathwayContent(props: PathwayProps) {
    const t = useMemo(() => translator(props.strings), [props.strings]);
    const {branding, steps, focus, general} = props;

    const style = {
        '--waypoint-accent': branding.accent,
        '--waypoint-accent-soft': branding.accentsoft,
        '--waypoint-accent-ring': branding.accentring,
        '--waypoint-accent-light': branding.accentlight,
        '--waypoint-banner': branding.bannercolor,
        '--waypoint-banner-panel': branding.bannerpanel,
        '--waypoint-banner-light': branding.bannerlight,
        '--waypoint-banner-muted': branding.bannermuted,
    } as CSSProperties;

    if (focus) {
        const position = steps.findIndex((step) => step.id === focus.sectionid);
        const step = position >= 0 ? steps[position] : null;
        return (
            <StringsContext.Provider value={t}>
                <div className="waypoint-root" style={style}>
                    {step
                        ? (
                            <FocusView step={step} partid={focus.partid} nextStep={steps[position + 1] ?? null}
                                backurl={focus.backurl} display={props.subsections} showStats={props.stats !== null} />
                        )
                        : <p className="waypoint-empty">{t('ui:noactivities')}</p>}
                </div>
            </StringsContext.Provider>
        );
    }

    const current = steps.find((step) => step.status === 'current') ?? null;

    return (
        <StringsContext.Provider value={t}>
            <div className="waypoint-root" style={style}>
                <div className="waypoint-header">
                    <Banner branding={branding} />
                    <Hero
                        coursename={props.coursename}
                        learner={props.learner}
                        progress={props.progress}
                        remaining={props.remaining}
                        resume={props.resume}
                        stats={props.stats}
                        steps={steps}
                    />
                </div>
                {props.secondarynav && (
                    <div className="secondary-navigation waypoint-secondary-navigation d-print-none">
                        <div className="secondarynav-tabbar navigation">
                            <Nav {...props.secondarynav} />
                        </div>
                    </div>
                )}
                {general && hasText(general) && <GeneralSection section={general} />}
                <StepMap steps={steps} layout={props.layout} showStats={props.stats !== null} display={props.subsections} />
                <div className="waypoint-columns">
                    <div className="waypoint-column-main">
                        {current && (
                            <CurrentStep step={current} focusmode={props.focusmode} display={props.subsections}
                                showStats={props.stats !== null} />
                        )}
                    </div>
                    <div className="waypoint-column-side">
                        {props.stats && <TeacherInsights students={props.stats.students} steps={steps} />}
                        {general && !hasText(general) && <GeneralSection section={general} />}
                        <BadgesPanel
                            badges={props.badges}
                            badgesurl={props.badgesurl}
                            showCounts={!props.learner && props.stats !== null}
                        />
                    </div>
                </div>
            </div>
        </StringsContext.Provider>
    );
}
