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
 * Types of the props sent by \format_waypoint\output\pathway::get_props().
 *
 * @module     format_waypoint/common/types
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import type {NavProps} from '@moodle/lms/core/nav/Nav';

/** Status of a step for the current user. */
export type StepStatus = 'done' | 'current' | 'available' | 'locked';

/** Completion state of an activity for the current user. */
export type CompletionState = 'none' | 'incomplete' | 'complete' | 'failed';

/** Layout of the step map. */
export type Layout = 'path' | 'grid';

/** How the subsections are displayed: merged into their step, as groups of activities, or as a small path. */
export type SubsectionDisplay = 'merged' | 'groups' | 'steps';

/** An activity of a step. */
export interface Activity {
    id: number;
    name: string;
    modname: string;
    modfullname: string;
    iconurl: string;
    url: string | null;
    available: boolean;
    /** Why the activity is not available, as plain text. */
    availability: string;
    /** Text or description shown with the activity, as HTML formatted by the server. Only for the steps detailed on the page. */
    content: string;
    /** Whether the user can tick the activity as done. */
    manual: boolean;
    tracked: boolean;
    completion: CompletionState;
    /** Whether this is the next activity to do in the course. */
    next: boolean;
    /** Section id of the subsection holding the activity, 0 when it is placed directly in the step. */
    partid: number;
}

/** A part of a step: one of its subsections. */
export interface Part {
    /** Section id of the subsection. */
    id: number;
    cmid: number;
    name: string;
    status: StepStatus;
    availability: string;
    completed: number;
    total: number;
    percentage: number;
    activitycount: number;
    badge: Badge | null;
    /** Share of the learners who completed the part, only for the users who can follow the progress. */
    completionrate: number | null;
}

/** A Moodle badge created by the format. */
export interface Badge {
    id: number;
    type: 'firststep' | 'halfway' | 'finisher' | 'step' | 'part';
    sectionid: number;
    name: string;
    description: string;
    imageurl: string;
    issued: boolean;
    dateissued: string | null;
    /** Number of learners who earned the badge, only for the users who can follow the progress. */
    issuedcount: number | null;
    url: string;
}

/** A step of the learning path. */
export interface Step {
    id: number;
    number: number;
    name: string;
    /** Summary of the section, as HTML formatted by the server. Only for the steps detailed on the page. */
    summary: string;
    url: string;
    focusurl: string;
    status: StepStatus;
    availability: string;
    completed: number;
    total: number;
    percentage: number;
    durationminutes: number;
    duration: string | null;
    activities: Activity[];
    activitycount: number;
    parts: Part[];
    badge: Badge | null;
    /** Share of the learners who completed the step, only for the users who can follow the progress. */
    completionrate: number | null;
    dropoff: boolean;
}

/** The next activity to do. */
export interface Resume {
    cmid: number;
    name: string;
    modname: string;
    iconurl: string;
    url: string;
    stepname: string;
    stepnumber: number;
    /** Name of the subsection holding the activity, if any. */
    partname: string | null;
    duration: string | null;
}

/** Colours and banner of the course. */
export interface Branding {
    accent: string;
    accentsoft: string;
    accentring: string;
    accentlight: string;
    bannercolor: string;
    /** Background of the panels placed on the banner colour. */
    bannerpanel: string;
    /** Accent text on the banner colour. */
    bannerlight: string;
    /** Secondary text on the banner colour. */
    bannermuted: string;
    bannerurl: string | null;
    bannerheight: 'none' | 'compact' | 'normal' | 'large';
    bannerposition: 'center' | 'top' | 'bottom';
}

/** Language strings, already resolved by the server. */
export type Strings = Record<string, string>;

/** Props of the root component. */
export interface PathwayProps {
    courseid: number;
    coursename: string;
    layout: Layout;
    subsections: SubsectionDisplay;
    focusmode: boolean;
    /** Whether the user is a learner of the course, whose progress is tracked. */
    learner: boolean;
    progress: {completed: number; total: number; percentage: number};
    remaining: string | null;
    resume: Resume | null;
    /** General section, when it is not a step but has something to show. */
    general: Step | null;
    steps: Step[];
    badges: Badge[];
    badgesurl: string | null;
    branding: Branding;
    stats: {students: number; average: number} | null;
    focus: {sectionid: number; partid: number; backurl: string} | null;
    /** Secondary navigation of the course, shown below the hero instead of above the page content. */
    secondarynav?: NavProps | null;
    strings: Strings;
}
