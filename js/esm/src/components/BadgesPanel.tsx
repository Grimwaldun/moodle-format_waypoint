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
 * Moodle badges of the course.
 *
 * @module     format_waypoint/components/BadgesPanel
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useStrings} from '../common/strings';
import type {Badge} from '../common/types';

interface BadgesPanelProps {
    badges: Badge[];
    badgesurl: string | null;
    /** Show how many users earned each badge, for the teachers, instead of the state for the user. */
    showCounts?: boolean;
}

/**
 * Text under a badge.
 *
 * @param badge the badge
 * @param showCounts whether the number of awards is shown
 * @param t the translator
 * @returns the text
 */
function badgeState(badge: Badge, showCounts: boolean, t: ReturnType<typeof useStrings>): string {
    if (showCounts) {
        return badge.issuedcount === 1 ? t('ui:badgeawardedone') : t('ui:badgeawarded', badge.issuedcount ?? 0);
    }
    if (badge.issued && badge.dateissued) {
        return t('ui:badgeearnedon', badge.dateissued);
    }
    return t(badge.issued ? 'ui:badgeearned' : 'ui:badgelocked');
}

/**
 * Lists the badges of the course, earned or not.
 */
export default function BadgesPanel({badges, badgesurl, showCounts = false}: BadgesPanelProps) {
    const t = useStrings();
    if (badges.length === 0) {
        return null;
    }

    return (
        <section className="waypoint-panel waypoint-badges" aria-labelledby="waypoint-badges-title"
            data-region="waypoint-badges">
            <h2 id="waypoint-badges-title" className="waypoint-kicker">{t('ui:badges')}</h2>
            <ul className="waypoint-badge-list">
                {badges.map((badge) => (
                    <li
                        key={badge.id}
                        className={`waypoint-badge${badge.issued || showCounts ? '' : ' waypoint-badge-locked'}`}
                        data-region="waypoint-badge"
                        data-badgeid={badge.id}
                    >
                        <a href={badge.url} className="waypoint-badge-link" title={badge.description}>
                            <img src={badge.imageurl} alt="" width={56} height={56} className="waypoint-badge-image" />
                            <span className="waypoint-badge-name">{badge.name}</span>
                            <span className="waypoint-badge-state">{badgeState(badge, showCounts, t)}</span>
                        </a>
                    </li>
                ))}
            </ul>
            {badgesurl && <a className="waypoint-link" href={badgesurl}>{t('ui:badgesall')}</a>}
        </section>
    );
}
