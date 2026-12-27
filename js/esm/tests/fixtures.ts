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
 * Shared data of the Jest tests.
 *
 * @module     format_waypoint/tests/fixtures
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import type {Activity, Part, PathwayProps, Step} from '../src/common/types';

/**
 * Builds an activity.
 *
 * @param id the course module id
 * @param overrides the values to change
 * @returns the activity
 */
export function makeActivity(id: number, overrides: Partial<Activity> = {}): Activity {
    return {
        id,
        name: `Activity ${id}`,
        modname: 'page',
        modfullname: 'Page',
        iconurl: '/icon.svg',
        url: `/mod/page/view.php?id=${id}`,
        available: true,
        availability: '',
        content: '',
        manual: false,
        tracked: true,
        completion: 'incomplete',
        next: false,
        partid: 0,
        ...overrides,
    };
}

/**
 * Builds a step.
 *
 * @param id the section id
 * @param overrides the values to change
 * @returns the step
 */
export function makeStep(id: number, overrides: Partial<Step> = {}): Step {
    const activities = overrides.activities ?? [makeActivity(id * 10), makeActivity(id * 10 + 1)];
    return {
        id,
        number: id,
        name: `Step ${id}`,
        summary: '',
        url: `/course/view.php?id=2#section-${id}`,
        focusurl: `/course/section.php?id=${id}`,
        status: 'available',
        availability: '',
        completed: 0,
        total: activities.length,
        percentage: 0,
        durationminutes: 0,
        duration: null,
        activities,
        activitycount: activities.length,
        parts: [],
        badge: null,
        completionrate: null,
        dropoff: false,
        ...overrides,
    };
}

/**
 * Builds a part.
 *
 * @param id the section id of the subsection
 * @param overrides the values to change
 * @returns the part
 */
export function makePart(id: number, overrides: Partial<Part> = {}): Part {
    return {
        id,
        cmid: id + 1000,
        name: `Part ${id}`,
        status: 'available',
        availability: '',
        completed: 0,
        total: 2,
        percentage: 0,
        activitycount: 2,
        badge: null,
        completionrate: null,
        ...overrides,
    };
}

/** English strings, as the server sends them. */
export const strings: Record<string, string> = {
    'ui:activitiescount': '{$a} activities',
    'ui:activitycount': '1 activity',
    'ui:availabilitynote': 'Not available yet.',
    'ui:average': 'Learner average',
    'ui:averagelabel': 'Average progress of the learners: {$a} %',
    'ui:badgeawarded': 'Awarded to {$a} learners',
    'ui:badgeawardedone': 'Awarded to 1 learner',
    'ui:badgeearned': 'Earned',
    'ui:badgeearnedon': 'Earned on {$a}',
    'ui:badgelocked': 'Not earned yet',
    'ui:badges': 'Course badges',
    'ui:badgesall': 'See all the badges of the course',
    'ui:completed': 'Completed',
    'ui:completionerror': 'Your progress could not be saved. Try again.',
    'ui:completionrate': 'Completed by {$a} % of learners',
    'ui:continue': 'Continue',
    'ui:currentstep': 'Current step',
    'ui:dropoff': 'Drop-off point',
    'ui:dropoffdesc': 'Many learners stop at the step "{$a}".',
    'ui:failed': 'Not passed',
    'ui:focusback': 'Back to the path',
    'ui:focusmodeopen': 'Open in focus mode',
    'ui:focusnext': 'Next',
    'ui:focusprevious': 'Previous',
    'ui:layoutgrid': 'Grid',
    'ui:layoutpath': 'Path',
    'ui:partcompletionrate': '{$a} % of learners',
    'ui:partcount': '1 part',
    'ui:partscount': '{$a} parts',
    'ui:partslabel': 'Parts of the step',
    'ui:resumepart': '{$a->step} › {$a->part}',
    'ui:markdone': 'Mark as done',
    'ui:marktodo': 'Mark as not done',
    'ui:nextstep': 'Complete a step to unlock the next one.',
    'ui:noactivities': 'No activities yet.',
    'ui:openactivity': 'Open the activity',
    'ui:openstep': 'Next step: {$a}',
    'ui:pathway': 'Your learning path',
    'ui:progress': 'Progress',
    'ui:progresslabel': 'Progress: {$a->percentage} %, {$a->completed} of {$a->total} activities completed',
    'ui:remaining': 'About {$a} left',
    'ui:resume': 'Resume where you left off',
    'ui:resumetitle': 'Step {$a->number} · {$a->name}',
    'ui:statusavailable': 'Available',
    'ui:statuscurrent': 'In progress',
    'ui:statusdone': 'Completed',
    'ui:statuslocked': 'Locked',
    'ui:stepcompletion': 'Completion of {$a->name}: {$a->percentage} %',
    'ui:stepof': 'Step {$a}',
    'ui:steps': '{$a} steps',
    'ui:stepsone': '1 step',
    'ui:studentsenrolledone': '1 learner enrolled',
    'ui:studentsenrolled': '{$a} learners enrolled',
    'ui:teacherinsights': 'Learner progress',
    'ui:todo': 'To do',
    'ui:viewlayout': 'Layout of the path',
};

/**
 * Builds the props of the root component.
 *
 * @param overrides the values to change
 * @returns the props
 */
export function makeProps(overrides: Partial<PathwayProps> = {}): PathwayProps {
    return {
        courseid: 2,
        coursename: 'Introduction to data science',
        layout: 'path',
        subsections: 'groups',
        focusmode: true,
        learner: true,
        progress: {completed: 2, total: 6, percentage: 33},
        remaining: '1 hour 30 mins',
        resume: {
            cmid: 20,
            name: 'Activity 20',
            modname: 'Page',
            iconurl: '/icon.svg',
            url: '/mod/page/view.php?id=20',
            stepname: 'Step 2',
            stepnumber: 2,
            partname: null,
            duration: null,
        },
        general: null,
        steps: [
            makeStep(1, {status: 'done', completed: 2, percentage: 100}),
            makeStep(2, {status: 'current', activities: [makeActivity(20, {next: true}), makeActivity(21)]}),
            makeStep(3, {status: 'locked', activities: [], activitycount: 0, total: 0, availability: 'Complete Step 2'}),
        ],
        badges: [{
            id: 7,
            type: 'firststep',
            sectionid: 0,
            name: 'First steps',
            description: 'Awarded for completing the first step.',
            imageurl: '/badge.png',
            issued: true,
            dateissued: '12 December 2026',
            issuedcount: 27,
            url: '/badges/badge.php?hash=abc',
        }],
        badgesurl: '/badges/view.php?type=2&id=2',
        branding: {
            accent: '#4338CA',
            accentsoft: '#ECEBFA',
            accentring: '#D9D7F4',
            accentlight: '#A9A4E6',
            bannercolor: '#16181D',
            bannerpanel: '#292B2F',
            bannerlight: '#A9A4E6',
            bannermuted: '#C9CCD4',
            bannerurl: null,
            bannerheight: 'normal',
            bannerposition: 'center',
        },
        stats: null,
        focus: null,
        strings,
        ...overrides,
    };
}
