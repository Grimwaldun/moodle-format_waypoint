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
 * Tests of the texts, the manual completion, the restrictions and the failures of the interface.
 *
 * @module     format_waypoint/tests/Contents
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {fireEvent, render, screen, waitFor, within} from '@testing-library/react';
import type {ReactNode} from 'react';
import {toggleCompletion} from '../src/common/completion';
import {translator} from '../src/common/format';
import {StringsContext} from '../src/common/strings';
import ActivityList from '../src/components/ActivityList';
import ErrorBoundary from '../src/components/ErrorBoundary';
import FocusView, {initialIndex} from '../src/components/FocusView';
import PartPath from '../src/components/PartPath';
import Pathway from '../src/Pathway';
import {makeActivity, makePart, makeProps, makeStep, strings} from './fixtures';

// The core navigation depends on @moodlehq/design-system, which is ESM only and cannot be resolved by Jest.
jest.mock('@moodle/lms/core/nav/Nav', () => ({
    __esModule: true,
    'default': () => null,
}));
jest.mock('../src/common/completion', () => ({toggleCompletion: jest.fn()}));

const toggle = toggleCompletion as jest.MockedFunction<typeof toggleCompletion>;

/**
 * Renders a node with the strings.
 *
 * @param node the node
 * @returns the render result
 */
function withStrings(node: ReactNode) {
    return render(<StringsContext.Provider value={translator(strings)}>{node}</StringsContext.Provider>);
}

const notifyFilterContentUpdated = jest.fn();

beforeEach(() => {
    mockAmdModule('core_filters/events', {notifyFilterContentUpdated});
});

const text = makeActivity(5, {name: 'Read this…', url: null, content: '<p>Read <em>this</em> first</p>', manual: true});

describe('texts and summaries', () => {
    it('shows a text instead of its name, and the description of an activity', async() => {
        const {container} = withStrings(
            <ActivityList activities={[text, makeActivity(6, {content: '<p>About activity 6</p>'})]} />
        );
        expect(container.querySelector('em')).toHaveTextContent('this');
        expect(screen.queryByText('Read this…', {selector: '.waypoint-activity-name'})).not.toBeInTheDocument();
        expect(screen.getByRole('link', {name: /Activity 6/})).toBeInTheDocument();
        expect(screen.getByText('About activity 6')).toBeInTheDocument();
        // The filters process the texts.
        await waitFor(() => expect(notifyFilterContentUpdated).toHaveBeenCalledTimes(2));
    });

    it('shows the summary of the current step and of the focused step', () => {
        const props = makeProps();
        props.steps[1] = {...props.steps[1], summary: '<p>Goals of the step</p>'};
        const {rerender} = render(<Pathway {...props} />);
        expect(screen.getByText('Goals of the step')).toBeInTheDocument();
        rerender(<Pathway {...props} focus={{sectionid: 2, partid: 0, backurl: '/'}} />);
        expect(screen.getByText('Goals of the step')).toBeInTheDocument();
    });

    it('presents the general section above the map when it has a text, beside the step otherwise', () => {
        const general = makeStep(9, {number: 0, name: 'Introduction', activities: [text]});
        const {container, rerender} = render(<Pathway {...makeProps({general})} />);
        const region = () => container.querySelector('[data-region="waypoint-general"]') as HTMLElement;
        expect(within(region()).getByRole('heading', {level: 2})).toHaveTextContent('Introduction');
        expect(region().nextElementSibling).toHaveAttribute('data-region', 'waypoint-map');

        rerender(<Pathway {...makeProps({general: {...general, activities: [makeActivity(1)]}})} />);
        expect(region().parentElement).toHaveClass('waypoint-column-side');
    });
});

describe('manual completion', () => {
    it('ticks a text in the list', async() => {
        toggle.mockResolvedValue(undefined);
        withStrings(<ActivityList activities={[text]} />);
        const button = screen.getByRole('button', {name: /Mark as done/});
        fireEvent.click(button);
        await waitFor(() => expect(toggle).toHaveBeenCalledWith(5, true));
        expect(button).toBeDisabled();
    });

    it('unticks an activity in focus mode, and says when it fails', async() => {
        toggle.mockRejectedValue(new Error('offline'));
        const step = makeStep(2, {activities: [makeActivity(20, {manual: true, completion: 'complete'})]});
        withStrings(<FocusView step={step} nextStep={null} backurl="/" />);
        fireEvent.click(screen.getByRole('button', {name: /Mark as not done/}));
        expect(await screen.findByRole('alert')).toHaveTextContent('Your progress could not be saved');
        expect(toggle).toHaveBeenCalledWith(20, false);
        expect(screen.getByRole('button', {name: /Mark as not done/})).toBeEnabled();
    });

    it('is not offered when the completion is automatic', () => {
        withStrings(<FocusView step={makeStep(2)} nextStep={null} backurl="/" />);
        expect(screen.queryByRole('button', {name: /Mark as/})).not.toBeInTheDocument();
    });
});

describe('restrictions', () => {
    const locked = makeActivity(7, {url: null, available: false, availability: 'Not available unless: Page 1 is complete'});

    it('tells why an activity is not available', () => {
        const {unmount} = withStrings(<ActivityList activities={[locked]} />);
        expect(screen.getByText(/Page 1 is complete/)).toBeInTheDocument();
        unmount();
        withStrings(<FocusView step={makeStep(2, {activities: [locked]})} nextStep={null} backurl="/" />);
        expect(screen.getByText(/Page 1 is complete/)).toBeInTheDocument();
    });

    it('shows the reason of a locked part without hovering it', () => {
        withStrings(<PartPath parts={[makePart(1, {status: 'locked', availability: 'Finish part A'})]} selected={0}
            onSelect={jest.fn()} />);
        expect(screen.getByText('Finish part A')).toBeVisible();
    });

    it('only mentions unlocking when a step is locked', () => {
        const props = makeProps();
        const {rerender} = render(<Pathway {...props} />);
        expect(screen.getByText('Complete a step to unlock the next one.')).toBeInTheDocument();
        rerender(<Pathway {...props} steps={props.steps.slice(0, 2)} />);
        expect(screen.queryByText('Complete a step to unlock the next one.')).not.toBeInTheDocument();
    });
});

describe('focus mode', () => {
    it('opens the part of a subsection page', () => {
        const activities = [makeActivity(1, {next: true}), makeActivity(2, {partid: 10, completion: 'complete'}),
            makeActivity(3, {partid: 10})];
        expect(initialIndex(activities)).toBe(0);
        expect(initialIndex(activities, 10)).toBe(2);
        expect(initialIndex(activities, 99)).toBe(0);
    });

    it('has no main landmark of its own, and does not number the general section', () => {
        withStrings(<FocusView step={makeStep(9, {number: 0, name: 'Introduction'})} nextStep={null} backurl="/" />);
        expect(screen.queryByRole('main')).not.toBeInTheDocument();
        expect(screen.queryByText('Step 0')).not.toBeInTheDocument();
    });
});

describe('details', () => {
    it('uses the singular', () => {
        const props = makeProps({learner: false, resume: null, stats: {students: 1, average: 0}});
        props.steps = props.steps.slice(0, 1);
        props.badges[0].issuedcount = 1;
        render(<Pathway {...props} />);
        expect(screen.getByText('1 step')).toBeInTheDocument();
        expect(screen.getAllByText('1 learner enrolled')).toHaveLength(2);
        expect(screen.getByText('Awarded to 1 learner')).toBeInTheDocument();
    });

    it('does not skip heading levels', () => {
        render(<Pathway {...makeProps({stats: {students: 2, average: 0}})} />);
        const levels = screen.getAllByRole('heading').map((heading) => Number(heading.tagName.slice(1)));
        expect(levels[0]).toBe(1);
        levels.forEach((level, index) => expect(level - (levels[index - 1] ?? 0)).toBeLessThanOrEqual(1));
    });

    it('replaces the interface when it fails', () => {
        const error = jest.spyOn(console, 'error').mockImplementation(() => undefined);
        const Broken = (): ReactNode => {
            throw new Error('broken');
        };
        render(<ErrorBoundary fallback={<a href="/step">Step 1</a>}><Broken /></ErrorBoundary>);
        expect(screen.getByRole('link', {name: 'Step 1'})).toBeInTheDocument();
        error.mockRestore();
    });
});
