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
 * Course header: name, progress and the shortcut to the next activity.
 *
 * @module     format_waypoint/components/Hero
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useStrings} from '../common/strings';
import type {PathwayProps} from '../common/types';
import Icon from './Icon';
import ProgressRing from './ProgressRing';

/**
 * Where the next activity is: its step, and its part when it is in a subsection.
 *
 * @param resume the next activity
 * @param t the translator
 * @returns the text
 */
export function resumeMeta(resume: NonNullable<PathwayProps['resume']>, t: ReturnType<typeof useStrings>): string {
    const step = resume.stepname === t('ui:stepof', resume.stepnumber)
        ? resume.stepname
        : t('ui:resumetitle', {number: resume.stepnumber, name: resume.stepname});
    return resume.partname ? t('ui:resumepart', {step, part: resume.partname}) : step;
}

type HeroProps = Pick<PathwayProps, 'coursename' | 'learner' | 'progress' | 'remaining' | 'resume' | 'stats' | 'steps'>;

/**
 * Renders the course header.
 */
export default function Hero({coursename, learner, progress, remaining, resume, stats, steps}: HeroProps) {
    const t = useStrings();
    // Teachers see the average progress of the learners rather than their own.
    const overview = !learner && stats !== null;

    return (
        <section className="waypoint-hero" aria-labelledby="waypoint-hero-title" data-region="waypoint-hero">
            <div className="waypoint-hero-main">
                <p className="waypoint-hero-kicker">{steps.length === 1 ? t('ui:stepsone') : t('ui:steps', steps.length)}</p>
                <h1 id="waypoint-hero-title" className="waypoint-hero-title">{coursename}</h1>
                {resume && (
                    <div className="waypoint-resume" data-region="waypoint-resume">
                        <span className="waypoint-resume-icon"><Icon name="play" size={22} /></span>
                        <div className="waypoint-resume-text">
                            <span className="waypoint-resume-label">{t('ui:resume')}</span>
                            <span className="waypoint-resume-name">{resume.name}</span>
                            <span className="waypoint-resume-meta">
                                {resumeMeta(resume, t)}
                            </span>
                        </div>
                        <a className="waypoint-resume-button" href={resume.url} data-action="waypoint-resume">
                            {t('ui:continue')}
                            <Icon name="arrow-right" />
                        </a>
                    </div>
                )}
            </div>
            <div className="waypoint-hero-progress">
                {overview ? (
                    <ProgressRing
                        percentage={stats.average}
                        label={t('ui:averagelabel', stats.average)}
                        caption={t('ui:average')}
                    />
                ) : (
                    <ProgressRing
                        percentage={progress.percentage}
                        label={t('ui:progresslabel', {percentage: progress.percentage, completed: progress.completed,
                            total: progress.total})}
                        caption={t('ui:completed')}
                    />
                )}
                {overview && (
                    <p className="waypoint-hero-remaining">
                        {stats.students === 1 ? t('ui:studentsenrolledone') : t('ui:studentsenrolled', stats.students)}
                    </p>
                )}
                {!overview && remaining && <p className="waypoint-hero-remaining">{t('ui:remaining', remaining)}</p>}
            </div>
        </section>
    );
}
