<?php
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
 * English strings for the Waypoint course format.
 *
 * @package    format_waypoint
 * @category   string
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

$string['accentcolor'] = 'Accent colour';
$string['accentcolor_help'] = 'Colour of the buttons, progress bars and current step, in the #RRGGBB form. Leave empty to use the colour of the institution.';
$string['badgecustomname'] = 'Name of the badge: {$a}';
$string['badgedefaultname_finisher'] = 'Path completed';
$string['badgedefaultname_firststep'] = 'First steps';
$string['badgedefaultname_halfway'] = 'Halfway there';
$string['badgedefaultname_part'] = 'Part completed: {$a}';
$string['badgedefaultname_step'] = 'Step completed: {$a}';
$string['badgedescription_finisher'] = 'Awarded for completing every activity of the learning path.';
$string['badgedescription_firststep'] = 'Awarded for completing the first step of the learning path.';
$string['badgedescription_halfway'] = 'Awarded for completing the first half of the learning path.';
$string['badgedescription_part'] = 'Awarded for completing the part "{$a}".';
$string['badgedescription_step'] = 'Awarded for completing the step "{$a}".';
$string['badges'] = 'Badges';
$string['badgesenabled'] = 'Built-in badges';
$string['badgesenabled_help'] = 'Creates modern course badges that follow the learning path. They are regular Moodle badges: they are awarded automatically when the activities are completed, appear in the learner profile and can be exported. Their criteria are kept in line with the activities that track completion.';
$string['badgetype_finisher'] = 'Path completed badge';
$string['badgetype_finisher_desc'] = 'Every activity of the path is completed';
$string['badgetype_firststep'] = 'First steps badge';
$string['badgetype_firststep_desc'] = 'The first step is completed';
$string['badgetype_halfway'] = 'Halfway there badge';
$string['badgetype_halfway_desc'] = 'The first half of the steps are completed';
$string['banner'] = 'Banner';
$string['banner_help'] = 'Image shown at the top of the course. A wide image of about 1920 × 320 pixels works best. Leave empty to use the banner of the institution.';
$string['bannercolor'] = 'Header colour';
$string['bannercolor_help'] = 'Colour of the course header, in the #RRGGBB form. Leave empty to use the colour of the institution.';
$string['bannerheight'] = 'Banner height';
$string['bannerheightcompact'] = 'Compact';
$string['bannerheightlarge'] = 'Large';
$string['bannerheightnone'] = 'No banner';
$string['bannerheightnormal'] = 'Normal';
$string['bannerposition'] = 'Banner framing';
$string['bannerpositionbottom'] = 'Bottom';
$string['bannerpositioncenter'] = 'Centre';
$string['bannerpositiontop'] = 'Top';
$string['cachedef_stats'] = 'Progress of the learners shown to the teachers';
$string['currentsection'] = 'Current step';
$string['error:invalidcolour'] = 'Enter a colour in the #RRGGBB form, for example #4338CA.';
$string['error:lowcontrast'] = 'White text on this colour is hard to read (contrast {$a->ratio}:1, at least {$a->minimum}:1 is required). Choose a darker colour.';
$string['estimatedduration'] = 'Estimated duration (minutes)';
$string['estimatedduration_help'] = 'Time a learner needs to complete this step. It is shown on the step and used to estimate the remaining time of the course. Leave 0 to hide it.';
$string['focusmode'] = 'Focus mode';
$string['focusmode_help'] = 'Lets learners open a step on its own page and go through its activities one at a time.';
$string['hidefromothers'] = 'Hide';
$string['layout'] = 'Default layout';
$string['layout_help'] = 'How the steps are drawn by default. Learners can switch between the two layouts.';
$string['layoutgrid'] = 'Grid';
$string['layoutpath'] = 'Path';
$string['legacysectionname'] = 'Step';
$string['loadingpathway'] = 'Loading the learning path…';
$string['managecoursebadges'] = 'Manage the badges of the course (image, description, criteria)';
$string['newsection'] = 'New step';
$string['page-course-view-waypoint'] = 'Any course main page in Waypoint format';
$string['page-course-view-waypoint-x'] = 'Any course page in Waypoint format';
$string['partbadges'] = 'Part badges';
$string['partbadges_help'] = 'Creates a course badge for each subsection, awarded when every activity of the subsection is completed.';
$string['plugin_description'] = 'The course is a visual learning path made of steps, with progress, focus mode and badges.';
$string['pluginname'] = 'Waypoint (learning path)';
$string['privacy:metadata'] = 'The Waypoint format plugin does not store any personal data.';
$string['section0name'] = 'Introduction';
$string['sectionname'] = 'Step';
$string['settings:accentcolor_desc'] = 'Default accent colour of the courses.';
$string['settings:allowcustomisation'] = 'Teachers can customise the colours';
$string['settings:allowcustomisation_desc'] = 'When disabled, every course uses the colours of the institution.';
$string['settings:appearance'] = 'Appearance of the institution';
$string['settings:appearance_desc'] = 'These values apply to every Waypoint course. Teachers can override some of them in the course settings when allowed.';
$string['settings:badges_desc'] = 'Built-in badges are regular course badges. Course badges must be enabled on the site.';
$string['settings:bannercolor_desc'] = 'Default colour of the course headers.';
$string['settings:defaultbadges'] = 'Built-in badges enabled by default';
$string['settings:defaultbadges_desc'] = 'Value of the built-in badges option for the new courses.';
$string['settings:defaultbanner'] = 'Default banner';
$string['settings:defaultbanner_desc'] = 'Banner used by the courses without a banner of their own.';
$string['settings:enforcebanner'] = 'Use the default banner in every course';
$string['settings:enforcebanner_desc'] = 'When enabled, teachers cannot set a banner of their own.';
$string['settings:enforcecontrast'] = 'Reject colours with a poor contrast';
$string['settings:enforcecontrast_desc'] = 'Rejects the colours on which white text does not reach the 4.5:1 contrast ratio required by WCAG 2.2 AA.';
$string['showfromothers'] = 'Show';
$string['showresume'] = 'Show the resume shortcut';
$string['stepbadge'] = 'Badge for this step';
$string['stepbadge_help'] = 'Creates a course badge awarded when every activity of this step is completed. Step badges must be enabled in the course settings.';
$string['stepbadges'] = 'Step badges';
$string['stepbadges_help'] = 'Allows a badge for each step. Choose the steps in the settings of each step.';
$string['stepdefaultname'] = 'Step {$a}';
$string['subsectiondisplay'] = 'Subsections';
$string['subsectiondisplay_help'] = 'How the subsections of a step are shown. Groups: each subsection is a titled, collapsible group of activities with its own progress. Small path: the subsections are the milestones of a small path inside the step. Merged: the activities of the subsections are listed with the other activities of the step.';
$string['subsectiondisplaygroups'] = 'Groups of activities';
$string['subsectiondisplaymerged'] = 'Merged into the step';
$string['subsectiondisplaysteps'] = 'Small path inside the step';
$string['task:syncbadges'] = 'Synchronise the badges of a Waypoint course';
$string['ui:activitiescount'] = '{$a} activities';
$string['ui:activitycount'] = '1 activity';
$string['ui:availabilitynote'] = 'Not available yet.';
$string['ui:average'] = 'Learner average';
$string['ui:averagelabel'] = 'Average progress of the learners: {$a} %';
$string['ui:badgeawarded'] = 'Awarded to {$a} learners';
$string['ui:badgeawardedone'] = 'Awarded to 1 learner';
$string['ui:badgeearned'] = 'Earned';
$string['ui:badgeearnedon'] = 'Earned on {$a}';
$string['ui:badgelocked'] = 'Not earned yet';
$string['ui:badges'] = 'Course badges';
$string['ui:badgesall'] = 'See all the badges of the course';
$string['ui:completed'] = 'Completed';
$string['ui:completionerror'] = 'Your progress could not be saved. Try again.';
$string['ui:completionrate'] = 'Completed by {$a} % of learners';
$string['ui:continue'] = 'Continue';
$string['ui:currentstep'] = 'Current step';
$string['ui:dropoff'] = 'Drop-off point';
$string['ui:dropoffdesc'] = 'Many learners stop at the step "{$a}".';
$string['ui:failed'] = 'Not passed';
$string['ui:focusback'] = 'Back to the path';
$string['ui:focusmodeopen'] = 'Open in focus mode';
$string['ui:focusnext'] = 'Next';
$string['ui:focusprevious'] = 'Previous';
$string['ui:layoutgrid'] = 'Grid';
$string['ui:layoutpath'] = 'Path';
$string['ui:markdone'] = 'Mark as done';
$string['ui:marktodo'] = 'Mark as not done';
$string['ui:nextstep'] = 'Complete a step to unlock the next one.';
$string['ui:noactivities'] = 'No activities yet.';
$string['ui:openactivity'] = 'Open the activity';
$string['ui:openstep'] = 'Next step: {$a}';
$string['ui:partcompletionrate'] = '{$a} % of learners';
$string['ui:partcount'] = '1 part';
$string['ui:partscount'] = '{$a} parts';
$string['ui:partslabel'] = 'Parts of the step';
$string['ui:pathway'] = 'Your learning path';
$string['ui:progress'] = 'Progress';
$string['ui:progresslabel'] = 'Progress: {$a->percentage} %, {$a->completed} of {$a->total} activities completed';
$string['ui:remaining'] = 'About {$a} left';
$string['ui:resume'] = 'Resume where you left off';
$string['ui:resumepart'] = '{$a->step} › {$a->part}';
$string['ui:resumetitle'] = 'Step {$a->number} · {$a->name}';
$string['ui:statusavailable'] = 'Available';
$string['ui:statuscurrent'] = 'In progress';
$string['ui:statusdone'] = 'Completed';
$string['ui:statuslocked'] = 'Locked';
$string['ui:stepcompletion'] = 'Completion of {$a->name}: {$a->percentage} %';
$string['ui:stepof'] = 'Step {$a}';
$string['ui:steps'] = '{$a} steps';
$string['ui:stepsone'] = '1 step';
$string['ui:studentsenrolled'] = '{$a} learners enrolled';
$string['ui:studentsenrolledone'] = '1 learner enrolled';
$string['ui:teacherinsights'] = 'Learner progress';
$string['ui:todo'] = 'To do';
$string['ui:viewlayout'] = 'Layout of the path';
