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
 * Helpers for the language strings resolved by the server.
 *
 * @module     format_waypoint/common/format
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import type {Strings} from './types';

/** Values replacing the {$a} placeholders of a language string. */
export type Params = string | number | Record<string, string | number>;

/**
 * Replaces the {$a} and {$a->name} placeholders of a Moodle language string.
 *
 * @param template the language string
 * @param params the value of {$a}, or the values of {$a->name}
 * @returns the string with its placeholders replaced
 */
export function fill(template: string, params?: Params): string {
    if (params === undefined) {
        return template;
    }
    if (typeof params === 'object') {
        return template.replace(/\{\$a->(\w+)\}/g, (match, key: string) =>
            Object.prototype.hasOwnProperty.call(params, key) ? String(params[key]) : match
        );
    }
    return template.split('{$a}').join(String(params));
}

/**
 * Builds a translator bound to the strings of the props.
 *
 * Unknown identifiers are returned as is, so a missing string is visible but never breaks the page.
 *
 * @param strings the strings sent by the server
 * @returns the translator
 */
export function translator(strings: Strings) {
    return (identifier: string, params?: Params): string => fill(strings[identifier] ?? identifier, params);
}

/** The translator type. */
export type Translate = ReturnType<typeof translator>;
