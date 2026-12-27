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
 * Jest tests of the root component.
 *
 * @module     format_waypoint/tests/Pathway
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {fireEvent, render, screen, within} from '@testing-library/react';
import Pathway from '../src/Pathway';
import {makeProps, makeStep} from './fixtures';

// The core navigation depends on @moodlehq/design-system, which is ESM only and cannot be resolved by Jest.
jest.mock('@moodle/lms/core/nav/Nav', () => ({
    __esModule: true,
    'default': ({items, navlabel}: {items: {key: string; text: string}[]; navlabel?: string}) => (
        <nav aria-label={navlabel}>{items.map((item) => <span key={item.key}>{item.text}</span>)}</nav>
    ),
}));

const secondarynav = {
    items: [{key: 'coursehome', text: 'Course', href: '/course/view.php?id=2', active: true, forceintomoremenu: false,
        showchildreninsubmenu: false, children: []}],
    morelabel: 'More',
    istablist: false,
    navlabel: 'Course menu',
};

describe('Pathway', () => {
    it('renders the header, the resume shortcut and the progress', () => {
        render(<Pathway {...makeProps()} />);
        expect(screen.getByRole('heading', {level: 1})).toHaveTextContent('Introduction to data science');
        expect(screen.getByRole('link', {name: /Continue/})).toHaveAttribute('href', '/mod/page/view.php?id=20');
        expect(screen.getByRole('img', {name: /Progress: 33 %, 2 of 6/})).toBeInTheDocument();
        expect(screen.getByText('About 1 hour 30 mins left')).toBeInTheDocument();
        // The default step name is not repeated after the step number.
        expect(screen.getByText('Step 2', {selector: '.waypoint-resume-meta'})).toBeInTheDocument();
    });

    it('shows the secondary navigation right after the hero', () => {
        const {container} = render(<Pathway {...makeProps({secondarynav})} />);
        const nav = screen.getByRole('navigation', {name: 'Course menu'});
        expect(nav).toHaveTextContent('Course');
        expect(container.querySelector('.waypoint-header')?.nextElementSibling).toContainElement(nav);
    });

    it('omits the secondary navigation when the theme renders it', () => {
        render(<Pathway {...makeProps()} />);
        expect(screen.queryByRole('navigation', {name: 'Course menu'})).not.toBeInTheDocument();
    });

    it('names a custom step after its number and handles the singular', () => {
        const props = makeProps();
        props.resume = {...props.resume!, stepname: 'Charts'};
        props.steps[2] = {...props.steps[2], activitycount: 1};
        render(<Pathway {...props} />);
        expect(screen.getByText('Step 2 · Charts')).toBeInTheDocument();
        expect(screen.getByText('1 activity')).toBeInTheDocument();
    });

    it('lists the steps and details the current one', () => {
        const {container} = render(<Pathway {...makeProps()} />);
        const steps = container.querySelectorAll('[data-region="waypoint-step"]');
        expect(Array.from(steps).map((step) => step.getAttribute('data-status'))).toEqual(['done', 'current', 'locked']);

        const current = container.querySelector('[data-region="waypoint-current"]') as HTMLElement;
        expect(within(current).getByRole('heading', {level: 2})).toHaveTextContent('Step 2');
        expect(within(current).getByRole('link', {name: /Open in focus mode/})).toHaveAttribute('href', '/course/section.php?id=2');
    });

    it('switches between the path and the grid', () => {
        const {container} = render(<Pathway {...makeProps()} />);
        expect(container.querySelector('.waypoint-steps-path')).not.toBeNull();
        fireEvent.click(screen.getByRole('button', {name: 'Grid'}));
        expect(container.querySelector('.waypoint-steps-grid')).not.toBeNull();
        expect(screen.getByRole('button', {name: 'Grid'})).toHaveAttribute('aria-pressed', 'true');
    });

    it('shows the Moodle badges of the course', () => {
        render(<Pathway {...makeProps()} />);
        expect(screen.getByRole('link', {name: /First steps/})).toHaveAttribute('href', '/badges/badge.php?hash=abc');
        expect(screen.getByText('Earned on 12 December 2026')).toBeInTheDocument();
        expect(screen.getByRole('link', {name: 'See all the badges of the course'})).toBeInTheDocument();
    });

    it('hides optional parts', () => {
        const {container} = render(<Pathway {...makeProps({resume: null, badges: [], focusmode: false})} />);
        expect(container.querySelector('[data-region="waypoint-resume"]')).toBeNull();
        expect(container.querySelector('[data-region="waypoint-badges"]')).toBeNull();
        expect(screen.queryByRole('link', {name: /Open in focus mode/})).not.toBeInTheDocument();
        expect(container.querySelector('[data-region="waypoint-insights"]')).toBeNull();
    });

    it('shows the learner progress and the drop-off points to teachers', () => {
        const props = makeProps({stats: {students: 28, average: 41}});
        props.steps[1] = {...props.steps[1], completionrate: 38, dropoff: true};
        render(<Pathway {...props} />);
        expect(screen.getByText('28 learners enrolled')).toBeInTheDocument();
        expect(document.querySelector('[data-region="waypoint-dropoff"]'))
            .toHaveTextContent('Many learners stop at the step "Step 2".');
    });

    it('gives teachers the average of the learners instead of their own progress', () => {
        render(<Pathway {...makeProps({learner: false, resume: null, stats: {students: 28, average: 41}})} />);
        expect(screen.getByRole('img', {name: 'Average progress of the learners: 41 %'})).toBeInTheDocument();
        expect(screen.getByText('Learner average')).toBeInTheDocument();
        expect(screen.getByText('Awarded to 27 learners')).toBeInTheDocument();
        expect(screen.queryByText(/Earned on/)).not.toBeInTheDocument();
    });

    it('applies the colours and the banner of the course', () => {
        const props = makeProps();
        props.branding = {...props.branding, accent: '#0F766E', bannerurl: '/banner.png'};
        const {container} = render(<Pathway {...props} />);
        const root = container.querySelector('.waypoint-root') as HTMLElement;
        expect(root.style.getPropertyValue('--waypoint-accent')).toBe('#0F766E');
        expect(container.querySelector('[data-region="waypoint-banner"]')).toHaveStyle({backgroundImage: 'url(/banner.png)'});
    });

    it('renders the focus mode of a step', () => {
        const props = makeProps({focus: {sectionid: 2, partid: 0, backurl: '/course/view.php?id=2'}});
        const {container} = render(<Pathway {...props} />);
        expect(container.querySelector('[data-region="waypoint-focus"]')).not.toBeNull();
        expect(container.querySelector('[data-region="waypoint-map"]')).toBeNull();
        expect(screen.getByRole('link', {name: /Back to the path/})).toHaveAttribute('href', '/course/view.php?id=2');
    });

    it('copes with an unknown focus step and an empty course', () => {
        render(<Pathway {...makeProps({focus: {sectionid: 99, partid: 0, backurl: '/'}})} />);
        expect(screen.getByText('No activities yet.')).toBeInTheDocument();

        render(<Pathway {...makeProps({steps: [], resume: null})} />);
        expect(screen.getAllByText('No activities yet.').length).toBeGreaterThan(0);
        expect(makeStep(1).total).toBe(2);
    });
});
