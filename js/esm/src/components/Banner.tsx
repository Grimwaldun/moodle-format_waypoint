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
 * Course banner.
 *
 * @module     format_waypoint/components/Banner
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import type {Branding} from '../common/types';

interface BannerProps {
    branding: Branding;
}

/**
 * Shows the banner image of the course, when there is one. The image is decorative.
 */
export default function Banner({branding}: BannerProps) {
    if (!branding.bannerurl || branding.bannerheight === 'none') {
        return null;
    }
    return (
        <div
            className={`waypoint-banner waypoint-banner-${branding.bannerheight}`}
            style={{backgroundImage: `url("${branding.bannerurl}")`, backgroundPosition: branding.bannerposition}}
            aria-hidden="true"
            data-region="waypoint-banner"
        />
    );
}
