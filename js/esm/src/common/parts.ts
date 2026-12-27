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
 * Helpers for the parts of a step, that is its subsections.
 *
 * @module     format_waypoint/common/parts
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import type {Activity, Part, Step, StepStatus, SubsectionDisplay} from './types';

/** Activities shown together: the ones of a part, or the ones placed directly in the step. */
export interface ActivityGroup {
    /** The part, or null for the activities placed directly in the step. */
    part: Part | null;
    /** The activities, with their index in the list of the step. */
    items: {activity: Activity; index: number}[];
}

/** One segment of the progress bar of a step. */
export interface Segment {
    key: string;
    part: Part | null;
    completed: number;
    total: number;
    status: StepStatus;
}

/**
 * Whether the parts of a step are shown.
 *
 * @param step the step
 * @param display how the subsections are displayed
 * @returns true when the step has parts and they are not merged
 */
export function showsParts(step: Pick<Step, 'parts'>, display: SubsectionDisplay): boolean {
    return display !== 'merged' && step.parts.length > 0;
}

/**
 * Groups consecutive activities by part, keeping the order of the course.
 *
 * Locked parts have no activity to list: they are added after the others, so that learners see what is coming.
 *
 * @param activities the activities of the step
 * @param parts the parts of the step
 * @param display how the subsections are displayed
 * @returns the groups
 */
export function groupActivities(activities: Activity[], parts: Part[], display: SubsectionDisplay): ActivityGroup[] {
    const items = activities.map((activity, index) => ({activity, index}));
    if (display === 'merged' || parts.length === 0) {
        return items.length ? [{part: null, items}] : [];
    }
    const byId = new Map(parts.map((part) => [part.id, part]));
    const groups: ActivityGroup[] = [];
    for (const item of items) {
        const part = byId.get(item.activity.partid) ?? null;
        const last = groups[groups.length - 1];
        if (last && last.part === part) {
            last.items.push(item);
        } else {
            groups.push({part, items: [item]});
        }
    }
    const listed = new Set(groups.map((group) => group.part?.id));
    for (const part of parts) {
        if (!listed.has(part.id)) {
            groups.push({part, items: []});
        }
    }
    return groups;
}

/**
 * Segments of the progress bar of a step: the activities placed directly in the step, then each part.
 *
 * @param step the step
 * @returns the segments, empty when the step shows no parts
 */
export function segmentsOf(step: Step): Segment[] {
    const direct = step.activities.filter((activity) => activity.partid === 0 && activity.tracked);
    const segments: Segment[] = [];
    if (direct.length > 0) {
        const completed = direct.filter((activity) => activity.completion === 'complete').length;
        segments.push({key: 'direct', part: null, completed, total: direct.length,
            status: completed === direct.length ? 'done' : 'available'});
    }
    for (const part of step.parts) {
        if (part.total > 0 || part.status === 'locked') {
            segments.push({key: `part-${part.id}`, part, completed: part.completed,
                total: Math.max(part.total, part.activitycount, 1), status: part.status});
        }
    }
    return segments;
}

/**
 * The part to open first: the current one, otherwise the first one that is not done, otherwise the first one.
 *
 * @param parts the parts of the step
 * @returns the part id, or 0 when there is no part
 */
export function initialPart(parts: Part[]): number {
    const open = parts.find((part) => part.status === 'current')
        ?? parts.find((part) => part.status !== 'done' && part.status !== 'locked')
        ?? parts[0];
    return open ? open.id : 0;
}
