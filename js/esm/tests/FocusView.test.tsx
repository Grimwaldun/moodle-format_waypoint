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
 * Jest tests of the focus mode.
 *
 * @module     format_waypoint/tests/FocusView
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {fireEvent, render, screen} from '@testing-library/react';
import {translator} from '../src/common/format';
import {StringsContext} from '../src/common/strings';
import FocusView, {initialIndex} from '../src/components/FocusView';
import {makeActivity, makeStep, strings} from './fixtures';
import type {Step} from '../src/common/types';

/**
 * Renders the focus mode with the strings.
 *
 * @param step the step
 * @param nextStep the next step
 * @returns the render result
 */
function renderFocus(step: Step, nextStep: Step | null = null) {
    return render(
        <StringsContext.Provider value={translator(strings)}>
            <FocusView step={step} nextStep={nextStep} backurl="/course/view.php?id=2" />
        </StringsContext.Provider>
    );
}

describe('initialIndex', () => {
    it('starts with the next activity of the course', () => {
        expect(initialIndex([makeActivity(1), makeActivity(2, {next: true})])).toBe(1);
    });

    it('otherwise starts with the first incomplete tracked activity', () => {
        expect(initialIndex([
            makeActivity(1, {completion: 'complete'}),
            makeActivity(2, {tracked: false, completion: 'none'}),
            makeActivity(3),
        ])).toBe(2);
    });

    it('starts with the first activity when everything is complete', () => {
        expect(initialIndex([makeActivity(1, {completion: 'complete'})])).toBe(0);
        expect(initialIndex([])).toBe(0);
    });
});

describe('FocusView', () => {
    const step = makeStep(2, {activities: [
        makeActivity(20, {completion: 'complete'}),
        makeActivity(21, {next: true}),
        makeActivity(22),
    ]});

    it('shows the next activity first and moves through the activities', () => {
        renderFocus(step);
        expect(screen.getByRole('heading', {level: 3})).toHaveTextContent('Activity 21');
        expect(screen.getByRole('link', {name: /Open the activity/})).toHaveAttribute('href', '/mod/page/view.php?id=21');

        fireEvent.click(screen.getByRole('button', {name: /Next/}));
        expect(screen.getByRole('heading', {level: 3})).toHaveTextContent('Activity 22');

        fireEvent.click(screen.getByRole('button', {name: /Previous/}));
        fireEvent.click(screen.getByRole('button', {name: /Previous/}));
        expect(screen.getByRole('heading', {level: 3})).toHaveTextContent('Activity 20');
        expect(screen.getByRole('button', {name: /Previous/})).toBeDisabled();
    });

    it('jumps to an activity picked in the outline', () => {
        renderFocus(step);
        fireEvent.click(screen.getByRole('button', {name: /Activity 22/}));
        expect(screen.getByRole('heading', {level: 3})).toHaveTextContent('Activity 22');
    });

    it('offers the next step after the last activity', () => {
        renderFocus(step, makeStep(3));
        fireEvent.click(screen.getByRole('button', {name: /Activity 22/}));
        expect(screen.getByRole('link', {name: /Next step: Step 3/})).toHaveAttribute('href', '/course/section.php?id=3');
    });

    it('does not offer a locked next step', () => {
        renderFocus(step, makeStep(3, {status: 'locked'}));
        fireEvent.click(screen.getByRole('button', {name: /Activity 22/}));
        expect(screen.queryByRole('link', {name: /Next step/})).not.toBeInTheDocument();
        expect(screen.getByRole('button', {name: /^Next/})).toBeDisabled();
    });
});
