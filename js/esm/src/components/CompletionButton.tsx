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
 * Button to tick an activity whose completion is manual.
 *
 * @module     format_waypoint/components/CompletionButton
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useState} from 'react';
import {toggleCompletion} from '../common/completion';
import {useStrings} from '../common/strings';
import type {Activity} from '../common/types';
import Icon from './Icon';

interface CompletionButtonProps {
    activity: Activity;
}

/**
 * Lets the learner mark the activity as done, or not done.
 */
export default function CompletionButton({activity}: CompletionButtonProps) {
    const t = useStrings();
    const [busy, setBusy] = useState(false);
    const [failed, setFailed] = useState(false);
    if (!activity.manual) {
        return null;
    }
    const complete = activity.completion === 'complete';

    const toggle = async() => {
        setBusy(true);
        setFailed(false);
        try {
            await toggleCompletion(activity.id, !complete);
        } catch {
            setFailed(true);
            setBusy(false);
        }
    };

    return (
        <div className="waypoint-completion">
            <button
                type="button"
                className="waypoint-secondary-button"
                onClick={toggle}
                disabled={busy}
                data-action="waypoint-toggle-completion"
            >
                {!complete && <Icon name="check" size={16} />}
                {t(complete ? 'ui:marktodo' : 'ui:markdone')}
                <span className="visually-hidden"> {activity.name}</span>
            </button>
            {failed && <span className="waypoint-completion-error" role="alert">{t('ui:completionerror')}</span>}
        </div>
    );
}
