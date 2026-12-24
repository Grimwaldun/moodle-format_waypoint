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
 * Jest tests of the parts of a step (subsections).
 *
 * @module     format_waypoint/tests/Parts
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {fireEvent, render, screen, within} from '@testing-library/react';
import type {ReactNode} from 'react';
import {translator} from '../src/common/format';
import {groupActivities, initialPart, segmentsOf, showsParts} from '../src/common/parts';
import {StringsContext} from '../src/common/strings';
import type {Step} from '../src/common/types';
import ActivityList from '../src/components/ActivityList';
import CurrentStep from '../src/components/CurrentStep';
import FocusView from '../src/components/FocusView';
import {resumeMeta} from '../src/components/Hero';
import StepCard from '../src/components/StepCard';
import Pathway from '../src/Pathway';
import {makeActivity, makePart, makeProps, makeStep, strings} from './fixtures';

// The core navigation depends on @moodlehq/design-system, which is ESM only and cannot be resolved by Jest.
jest.mock('@moodle/lms/core/nav/Nav', () => ({
    __esModule: true,
    'default': () => null,
}));

const t = translator(strings);

/**
 * Renders a node with the strings.
 *
 * @param node the node
 * @returns the render result
 */
function withStrings(node: ReactNode) {
    return render(<StringsContext.Provider value={t}>{node}</StringsContext.Provider>);
}

/**
 * A step with an introduction, part 10 (done), part 20 (current) and part 30 (locked).
 *
 * @returns the step
 */
function stepWithParts(): Step {
    return makeStep(3, {
        status: 'current',
        activities: [
            makeActivity(1, {completion: 'complete'}),
            makeActivity(2, {partid: 10, completion: 'complete'}),
            makeActivity(3, {partid: 10, completion: 'complete'}),
            makeActivity(4, {partid: 20, completion: 'complete'}),
            makeActivity(5, {partid: 20, next: true}),
        ],
        parts: [
            makePart(10, {name: 'Charts', status: 'done', completed: 2, total: 2, percentage: 100}),
            makePart(20, {name: 'Dashboards', status: 'current', completed: 1, total: 2, percentage: 50, completionrate: 38}),
            makePart(30, {name: 'Project', status: 'locked', completed: 0, total: 0, activitycount: 3,
                availability: 'Not available unless: Dashboards is complete'}),
        ],
    });
}

describe('part helpers', () => {
    it('groups consecutive activities by part and adds the locked parts', () => {
        const step = stepWithParts();
        const groups = groupActivities(step.activities, step.parts, 'groups');
        expect(groups.map((group) => group.part?.name ?? null)).toEqual([null, 'Charts', 'Dashboards', 'Project']);
        expect(groups[2].items.map((item) => item.index)).toEqual([3, 4]);
        expect(groups[3].items).toEqual([]);
    });

    it('keeps a single list when the parts are merged', () => {
        const step = stepWithParts();
        expect(groupActivities(step.activities, step.parts, 'merged')).toHaveLength(1);
        expect(showsParts(step, 'merged')).toBe(false);
        expect(showsParts(step, 'steps')).toBe(true);
        expect(showsParts(makeStep(1), 'groups')).toBe(false);
    });

    it('cuts the progress bar into the introduction and the parts', () => {
        const segments = segmentsOf(stepWithParts());
        expect(segments.map((segment) => [segment.key, segment.completed, segment.total, segment.status])).toEqual([
            ['direct', 1, 1, 'done'],
            ['part-10', 2, 2, 'done'],
            ['part-20', 1, 2, 'current'],
            ['part-30', 0, 3, 'locked'],
        ]);
    });

    it('opens the current part first', () => {
        const step = stepWithParts();
        expect(initialPart(step.parts)).toBe(20);
        expect(initialPart([makePart(1, {status: 'done'}), makePart(2)])).toBe(2);
        expect(initialPart([])).toBe(0);
    });

    it('names the part of the next activity', () => {
        const resume = {...makeProps().resume!, partname: 'Dashboards'};
        expect(resumeMeta(resume, t)).toBe('Step 2 › Dashboards');
        expect(resumeMeta({...resume, stepname: 'Visualising data'}, t)).toBe('Step 2 · Visualising data › Dashboards');
    });
});

describe('ActivityList with parts', () => {
    it('opens the current part, closes the others and explains the locked one', () => {
        withStrings(<ActivityList activities={stepWithParts().activities} parts={stepWithParts().parts} display="groups" />);
        const charts = screen.getByRole('button', {name: /Charts/});
        const dashboards = screen.getByRole('button', {name: /Dashboards/});
        expect(charts).toHaveAttribute('aria-expanded', 'false');
        expect(dashboards).toHaveAttribute('aria-expanded', 'true');
        expect(screen.getByText('Activity 5')).toBeInTheDocument();
        expect(screen.queryByText('Activity 2')).not.toBeInTheDocument();
        expect(screen.queryByRole('button', {name: /Project/})).not.toBeInTheDocument();
        expect(screen.getByText('Not available unless: Dashboards is complete')).toBeInTheDocument();

        fireEvent.click(charts);
        expect(charts).toHaveAttribute('aria-expanded', 'true');
        expect(screen.getByText('Activity 2')).toBeInTheDocument();
    });

    it('shows the completion rate of each part to teachers', () => {
        const step = stepWithParts();
        withStrings(<ActivityList activities={step.activities} parts={step.parts} display="groups" showStats />);
        expect(screen.getByText('38 % of learners')).toBeInTheDocument();
    });
});

describe('StepCard with parts', () => {
    it('shows the number of parts and one segment per part', () => {
        const {container} = withStrings(
            <ol><StepCard step={stepWithParts()} previous={null} next={null} showStats={false} display="groups" /></ol>
        );
        expect(screen.getByText(/3 parts/)).toBeInTheDocument();
        expect(container.querySelectorAll('.waypoint-segment-bar')).toHaveLength(4);
        expect(container.querySelector('.waypoint-step-bar')).toBeNull();
    });

    it('keeps the single bar when the parts are merged', () => {
        const {container} = withStrings(
            <ol><StepCard step={stepWithParts()} previous={null} next={null} showStats={false} display="merged" /></ol>
        );
        expect(container.querySelector('.waypoint-step-bar')).not.toBeNull();
        expect(screen.queryByText(/3 parts/)).not.toBeInTheDocument();
    });
});

describe('small path of parts', () => {
    it('lists the activities of the picked part in the current step', () => {
        const {container} = withStrings(<CurrentStep step={stepWithParts()} focusmode={false} display="steps" />);
        const path = container.querySelector('[data-region="waypoint-partpath"]') as HTMLElement;
        expect(within(path).getByRole('button', {name: /Dashboards/})).toHaveAttribute('aria-pressed', 'true');
        expect(screen.getByText('Activity 1')).toBeInTheDocument();
        expect(screen.getByText('Activity 5')).toBeInTheDocument();
        expect(screen.queryByText('Activity 2')).not.toBeInTheDocument();

        fireEvent.click(within(path).getByRole('button', {name: /Charts/}));
        expect(screen.getByText('Activity 2')).toBeInTheDocument();
        expect(screen.queryByText('Activity 5')).not.toBeInTheDocument();
        expect(within(path).queryByRole('button', {name: /Project/})).not.toBeInTheDocument();
    });

    it('jumps to the first activity of a part in focus mode', () => {
        const {container} = withStrings(
            <FocusView step={stepWithParts()} nextStep={null} backurl="/" display="steps" />
        );
        expect(screen.getByRole('heading', {level: 3})).toHaveTextContent('Activity 5');
        const path = container.querySelector('[data-region="waypoint-partpath"]') as HTMLElement;
        fireEvent.click(within(path).getByRole('button', {name: /Charts/}));
        expect(screen.getByRole('heading', {level: 3})).toHaveTextContent('Activity 2');
    });

    it('is only used in the small path display', () => {
        const props = makeProps();
        props.steps[1] = stepWithParts();
        const {container, rerender} = render(<Pathway {...props} subsections="groups" />);
        expect(container.querySelector('[data-region="waypoint-partpath"]')).toBeNull();
        expect(container.querySelectorAll('[data-region="waypoint-part"]')).toHaveLength(3);

        rerender(<Pathway {...props} subsections="steps" />);
        expect(container.querySelector('[data-region="waypoint-partpath"]')).not.toBeNull();
    });
});
