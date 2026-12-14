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
 * Jest tests of the string helpers.
 *
 * @module     format_waypoint/tests/format
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {fill, translator} from '../src/common/format';

describe('fill', () => {
    it('returns the string unchanged without parameters', () => {
        expect(fill('Hello {$a}')).toBe('Hello {$a}');
    });

    it('replaces every {$a}', () => {
        expect(fill('{$a} and {$a}', 3)).toBe('3 and 3');
    });

    it('replaces named placeholders and keeps the unknown ones', () => {
        expect(fill('Step {$a->number} · {$a->name} {$a->other}', {number: 2, name: 'Charts'}))
            .toBe('Step 2 · Charts {$a->other}');
    });
});

describe('translator', () => {
    it('translates known identifiers and shows unknown ones', () => {
        const t = translator({'ui:steps': '{$a} steps'});
        expect(t('ui:steps', 6)).toBe('6 steps');
        expect(t('ui:missing')).toBe('ui:missing');
    });
});
