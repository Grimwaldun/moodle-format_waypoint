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
 * Manual completion of the activities.
 *
 * @module     format_waypoint/common/completion
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {fetchOne} from '@moodle/lms/core/ajax';

/**
 * Marks an activity as done or not done for the current user, then reloads the page.
 *
 * Completing an activity can unlock steps, award badges and move the resume shortcut: the server computes them all.
 *
 * @param cmid the course module id
 * @param completed the new state
 */
export async function toggleCompletion(cmid: number, completed: boolean): Promise<void> {
    await fetchOne({
        methodname: 'core_completion_update_activity_completion_status_manually',
        args: {cmid, completed},
    });
    window.location.reload();
}
