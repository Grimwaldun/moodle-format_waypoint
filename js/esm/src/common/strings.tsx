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
 * React context giving the components access to the language strings.
 *
 * @module     format_waypoint/common/strings
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {createContext, useContext} from 'react';
import {translator, type Translate} from './format';

/** Context holding the translator of the page. */
export const StringsContext = createContext<Translate>(translator({}));

/**
 * Returns the translator of the page.
 *
 * @returns the translator
 */
export function useStrings(): Translate {
    return useContext(StringsContext);
}
