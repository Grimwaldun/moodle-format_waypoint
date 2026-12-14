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
 * Jest tests of the step cards.
 *
 * @module     format_waypoint/tests/StepCard
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {render, screen} from '@testing-library/react';
import {translator} from '../src/common/format';
import {StringsContext} from '../src/common/strings';
import StepCard, {connectorState} from '../src/components/StepCard';
import {makeStep, strings} from './fixtures';
import type {Step} from '../src/common/types';

/**
 * Renders a card inside a list, with the strings.
 *
 * @param step the step
 * @param showStats whether the statistics are shown
 * @returns the render result
 */
function renderCard(step: Step, showStats = false) {
    return render(
        <StringsContext.Provider value={translator(strings)}>
            <ol><StepCard step={step} previous={null} next={null} showStats={showStats} /></ol>
        </StringsContext.Provider>
    );
}

describe('connectorState', () => {
    it('hides the connectors at both ends', () => {
        expect(connectorState(null, 'done')).toBe('none');
        expect(connectorState('done', null)).toBe('none');
    });

    it('colours the connectors by progress', () => {
        expect(connectorState('done', 'current')).toBe('done');
        expect(connectorState('current', 'available')).toBe('active');
        expect(connectorState('current', 'locked')).toBe('locked');
        expect(connectorState('locked', 'available')).toBe('locked');
    });
});

describe('StepCard', () => {
    it('links an open step and marks the current one', () => {
        const {container} = renderCard(makeStep(2, {status: 'current', percentage: 50}));
        expect(screen.getByRole('link', {name: 'Step 2'})).toHaveAttribute('href', '/course/view.php?id=2#section-2');
        expect(container.querySelector('li')).toHaveAttribute('aria-current', 'step');
        expect(screen.getByText('In progress · 50 %')).toBeInTheDocument();
        expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '50');
    });

    it('does not link a locked step and explains why', () => {
        renderCard(makeStep(3, {status: 'locked', availability: 'Complete Step 2'}));
        expect(screen.queryByRole('link')).not.toBeInTheDocument();
        expect(screen.getByText('Locked')).toBeInTheDocument();
        expect(screen.getByText('Complete Step 2')).toBeInTheDocument();
    });

    it('shows the completion rate only to the users who follow the progress', () => {
        const step = makeStep(2, {completionrate: 25, dropoff: true});
        const {container, rerender} = renderCard(step, false);
        expect(screen.queryByText('Completed by 25 % of learners')).not.toBeInTheDocument();

        rerender(
            <StringsContext.Provider value={translator(strings)}>
                <ol><StepCard step={step} previous={null} next={null} showStats /></ol>
            </StringsContext.Provider>
        );
        expect(screen.getByText('Completed by 25 % of learners')).toBeInTheDocument();
        expect(container.querySelector('.waypoint-step-rate-dropoff')).not.toBeNull();
    });
});
