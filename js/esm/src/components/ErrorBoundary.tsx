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
 * Keeps the course usable when the interface fails.
 *
 * @module     format_waypoint/components/ErrorBoundary
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {Component, type ReactNode} from 'react';

interface ErrorBoundaryProps {
    /** Shown instead of the interface when it fails. */
    fallback: ReactNode;
    children: ReactNode;
}

/**
 * Replaces its children by the fallback when one of them throws an error.
 */
export default class ErrorBoundary extends Component<ErrorBoundaryProps, {failed: boolean}> {
    state = {failed: false};

    /**
     * Records the failure.
     *
     * @returns the new state
     */
    static getDerivedStateFromError() {
        return {failed: true};
    }

    /**
     * Renders the interface, or the fallback.
     *
     * @returns the content
     */
    render(): ReactNode {
        return this.state.failed ? this.props.fallback : this.props.children;
    }
}
