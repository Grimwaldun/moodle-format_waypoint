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

namespace format_waypoint\local;

use award_criteria;
use core\context\course as context_course;
use core_courseformat\base as course_format;
use core\url;
use core_badges\badge;
use stdClass;

/**
 * Creates and keeps up to date the built-in badges of a Waypoint course.
 *
 * The badges are regular Moodle course badges: they are awarded by Moodle when the criteria are met,
 * appear in the user profile and can be exported as Open Badges. This class only maps each built-in
 * badge type to a Moodle badge and keeps its activity completion criteria in line with the course.
 *
 * @package    format_waypoint
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class badge_manager {
    /** @var string Awarded when the first step with tracked activities is completed. */
    public const TYPE_FIRSTSTEP = 'firststep';

    /** @var string Awarded when the first half of the steps are completed. */
    public const TYPE_HALFWAY = 'halfway';

    /** @var string Awarded when every tracked activity of the course is completed. */
    public const TYPE_FINISHER = 'finisher';

    /** @var string Awarded when one particular step is completed. */
    public const TYPE_STEP = 'step';

    /** @var string Awarded when one particular part of a step (a subsection) is completed. */
    public const TYPE_PART = 'part';

    /** @var string[] The badge types configured at course level. */
    public const COURSE_TYPES = [self::TYPE_FIRSTSTEP, self::TYPE_HALFWAY, self::TYPE_FINISHER];

    /** @var string[] Capabilities needed to choose the badges of a course, as in the core badge pages. */
    public const CAPABILITIES = [
        'moodle/badges:createbadge',
        'moodle/badges:configuredetails',
        'moodle/badges:configurecriteria',
    ];

    /** @var string Table mapping the badge types to Moodle badges. */
    protected const TABLE = 'format_waypoint_badges';

    /**
     * Constructor.
     *
     * @param int $courseid the course id
     */
    public function __construct(
        /** @var int the course id */
        protected readonly int $courseid,
    ) {
        global $CFG;
        require_once($CFG->libdir . '/badgeslib.php');
        require_once($CFG->dirroot . '/badges/criteria/award_criteria.php');
    }

    /**
     * Whether course badges are enabled on the site.
     *
     * @return bool
     */
    public static function badges_available(): bool {
        global $CFG;
        return !empty($CFG->enablebadges) && !empty($CFG->badges_allowcoursebadges);
    }

    /**
     * Whether the current user can choose the badges of a course.
     *
     * The user who has just created a course is not enrolled in it yet, so the role they are about to get counts.
     *
     * @param int $courseid the course id
     * @return bool
     */
    public static function can_configure(int $courseid): bool {
        $context = context_course::instance($courseid);
        foreach (self::CAPABILITIES as $capability) {
            if (!guess_if_creator_will_have_course_capability($capability, $context)) {
                return false;
            }
        }
        return true;
    }

    /**
     * Names of the course options that choose the badges.
     *
     * @return string[]
     */
    public static function get_option_names(): array {
        $names = ['badgesenabled', 'stepbadges', 'partbadges'];
        foreach (self::COURSE_TYPES as $type) {
            $names[] = 'badge' . $type;
            $names[] = 'badge' . $type . 'name';
        }
        return $names;
    }

    /**
     * Whether the format has created badges in a course.
     *
     * @param int $courseid the course id
     * @return bool
     */
    public static function has_mappings(int $courseid): bool {
        global $DB;
        return $DB->record_exists(self::TABLE, ['courseid' => $courseid]);
    }

    /**
     * Deletes the badge mappings of a course. The badges themselves belong to the course and are deleted with it.
     *
     * @param int $courseid the course id
     */
    public static function delete_course_mappings(int $courseid): void {
        global $DB;
        $DB->delete_records(self::TABLE, ['courseid' => $courseid]);
    }

    /**
     * Brings the badges of the course in line with its options and its activities.
     *
     * @param course_format|null $format the format instance to read the options from, when the caller just changed them
     */
    public function sync(?course_format $format = null): void {
        global $DB;

        if (!self::badges_available()) {
            return;
        }
        $format = $format ?? course_get_format($this->courseid);
        if ($format->get_format() !== 'waypoint') {
            $this->deactivate_all();
            return;
        }

        $mappings = [];
        foreach ($DB->get_records(self::TABLE, ['courseid' => $this->courseid]) as $mapping) {
            $mappings[$mapping->badgetype . ':' . $mapping->sectionid] = $mapping;
        }
        foreach ($this->get_plan($format) as $entry) {
            $key = $entry->type . ':' . $entry->sectionid;
            $this->apply($entry, $mappings[$key] ?? null);
            unset($mappings[$key]);
        }

        // Badges of steps that disappeared or no longer want a badge.
        foreach ($mappings as $mapping) {
            $badge = $this->load_badge($mapping);
            if ($badge) {
                $this->deactivate($badge);
            }
        }
    }

    /**
     * Describes the badges the course should have.
     *
     * @param course_format|null $format the format instance to read the options from
     * @return stdClass[] objects with the type, sectionid, enabled, name, description and cmids properties
     */
    public function get_plan(?course_format $format = null): array {
        $format = $format ?? course_get_format($this->courseid);
        $options = $format->get_format_options();
        $modinfo = get_fast_modinfo($this->courseid);
        $enabled = !empty($options['badgesenabled']);

        $stepcmids = [];
        foreach (structure::get_steps($modinfo) as $section) {
            $cmids = structure::get_trackable_cmids($section);
            if ($cmids) {
                $stepcmids[$section->id] = $cmids;
            }
        }
        $allcmids = array_merge([], ...array_values($stepcmids));
        $halfcount = (int)ceil(count($stepcmids) / 2);

        $criteria = [
            self::TYPE_FIRSTSTEP => $stepcmids ? reset($stepcmids) : [],
            self::TYPE_HALFWAY => count($stepcmids) >= 2
                ? array_merge([], ...array_slice(array_values($stepcmids), 0, $halfcount))
                : [],
            self::TYPE_FINISHER => $allcmids,
        ];

        $plan = [];
        foreach (self::COURSE_TYPES as $type) {
            $customname = trim((string)($options['badge' . $type . 'name'] ?? ''));
            $plan[] = (object)[
                'type' => $type,
                'sectionid' => 0,
                'enabled' => $enabled && !empty($options['badge' . $type]),
                'name' => $customname !== '' ? $customname : get_string('badgedefaultname_' . $type, 'format_waypoint'),
                'description' => get_string('badgedescription_' . $type, 'format_waypoint'),
                'cmids' => $criteria[$type],
            ];
        }

        $stepbadges = $enabled && !empty($options['stepbadges']);
        $partbadges = $enabled && !empty($options['partbadges']);
        foreach ($stepcmids as $sectionid => $cmids) {
            $section = $modinfo->get_section_info_by_id($sectionid);
            $sectionname = structure::plain_text($format->get_section_name($section));
            $plan[] = (object)[
                'type' => self::TYPE_STEP,
                'sectionid' => (int)$sectionid,
                'enabled' => $stepbadges && !empty($section->stepbadge),
                'name' => get_string('badgedefaultname_step', 'format_waypoint', $sectionname),
                'description' => get_string('badgedescription_step', 'format_waypoint', $sectionname),
                'cmids' => $cmids,
            ];
        }
        // One badge per part of a step, that is per subsection with tracked activities.
        foreach (structure::get_steps($modinfo) as $section) {
            foreach (structure::get_step_parts($section) as $part) {
                $cmids = $part['section']->visible ? structure::get_part_trackable_cmids($part) : [];
                if (!$cmids) {
                    continue;
                }
                $partname = structure::plain_text($part['cm']->get_formatted_name());
                $plan[] = (object)[
                    'type' => self::TYPE_PART,
                    'sectionid' => (int)$part['section']->id,
                    'enabled' => $partbadges,
                    'name' => get_string('badgedefaultname_part', 'format_waypoint', $partname),
                    'description' => get_string('badgedescription_part', 'format_waypoint', $partname),
                    'cmids' => $cmids,
                ];
            }
        }
        return $plan;
    }

    /**
     * Applies one entry of the plan.
     *
     * @param stdClass $entry the plan entry
     * @param stdClass|null $mapping the mapping record of the badge, if it was already created
     */
    protected function apply(stdClass $entry, ?stdClass $mapping): void {
        global $DB;

        $badge = $mapping ? $this->load_badge($mapping) : null;

        if (!$entry->enabled || empty($entry->cmids)) {
            if ($badge) {
                $this->deactivate($badge);
            }
            return;
        }

        if (!$badge) {
            $badge = $this->create_badge($entry);
            $now = time();
            $DB->insert_record(self::TABLE, (object)[
                'courseid' => $this->courseid,
                'sectionid' => $entry->sectionid,
                'badgetype' => $entry->type,
                'badgeid' => $badge->id,
                'timecreated' => $now,
                'timemodified' => $now,
            ]);
        } else if ($badge->name !== $entry->name && !$badge->is_locked()) {
            $badge->name = $entry->name;
            $badge->imagecaption = $entry->name;
            $badge->save();
            if ($mapping) {
                $DB->set_field(self::TABLE, 'timemodified', time(), ['id' => $mapping->id]);
            }
        }

        if (!$badge->is_locked() && $this->set_criteria($badge, $entry->cmids)) {
            $badge = new badge($badge->id);
        }
        $this->activate($badge);
    }

    /**
     * Loads the badge of a mapping, removing the mapping when the badge was deleted.
     *
     * @param stdClass $mapping the mapping record
     * @return badge|null
     */
    protected function load_badge(stdClass $mapping): ?badge {
        global $DB;
        $status = $DB->get_field('badge', 'status', ['id' => $mapping->badgeid]);
        if ($status === false || (int)$status === BADGE_STATUS_ARCHIVED) {
            $DB->delete_records(self::TABLE, ['id' => $mapping->id]);
            return null;
        }
        return new badge($mapping->badgeid);
    }

    /**
     * Creates a Moodle course badge with the image of its type.
     *
     * @param stdClass $entry the plan entry
     * @return badge
     */
    protected function create_badge(stdClass $entry): badge {
        global $CFG, $SITE;

        $data = (object)[
            'name' => $entry->name,
            'version' => '1.0',
            'language' => current_language(),
            'description' => $entry->description,
            'imagecaption' => $entry->name,
            'issuername' => !empty($CFG->badges_defaultissuername)
                ? $CFG->badges_defaultissuername
                : structure::plain_text(format_string($SITE->fullname)),
            'issuerurl' => $CFG->wwwroot,
            'issuercontact' => $CFG->badges_defaultissuercontact ?? '',
            'expiry' => 0,
        ];
        $badge = badge::create_badge($data, $this->courseid);

        $source = $CFG->dirroot . '/course/format/waypoint/pix/badges/' . $entry->type . '.png';
        $image = make_request_directory() . '/' . $entry->type . '.png';
        if (copy($source, $image)) {
            badges_process_badge_image($badge, $image);
        }
        return new badge($badge->id);
    }

    /**
     * Makes the badge require the completion of the given activities.
     *
     * @param badge $badge the badge, which must not be locked
     * @param int[] $cmids the course module ids
     * @return bool whether the criteria changed
     */
    protected function set_criteria(badge $badge, array $cmids): bool {
        sort($cmids);
        $criteria = $badge->get_criteria();

        if (empty($criteria[BADGE_CRITERIA_TYPE_OVERALL])) {
            award_criteria::build(['criteriatype' => BADGE_CRITERIA_TYPE_OVERALL, 'badgeid' => $badge->id])
                ->save(['agg' => BADGE_CRITERIA_AGGREGATION_ALL]);
        }

        $activity = $criteria[BADGE_CRITERIA_TYPE_ACTIVITY] ?? null;
        if ($activity) {
            $current = array_map('intval', array_keys($activity->params));
            sort($current);
            if ($current === $cmids && (int)$activity->method === BADGE_CRITERIA_AGGREGATION_ALL) {
                return false;
            }
        } else {
            $activity = award_criteria::build(['criteriatype' => BADGE_CRITERIA_TYPE_ACTIVITY, 'badgeid' => $badge->id]);
        }

        $params = ['agg' => BADGE_CRITERIA_AGGREGATION_ALL];
        foreach ($cmids as $cmid) {
            $params['module_' . $cmid] = $cmid;
        }
        $activity->save($params);
        return true;
    }

    /**
     * Enables a badge and awards it to the users who already meet its criteria.
     *
     * @param badge $badge the badge
     */
    protected function activate(badge $badge): void {
        if ($badge->is_active() || !$badge->has_criteria()) {
            return;
        }
        if ($badge->is_locked()) {
            $badge->set_status(BADGE_STATUS_ACTIVE_LOCKED);
            return;
        }
        $badge->set_status(BADGE_STATUS_ACTIVE);
        $badge->review_all_criteria();
    }

    /**
     * Disables a badge, keeping the badges already awarded.
     *
     * @param badge $badge the badge
     */
    protected function deactivate(badge $badge): void {
        if (!$badge->is_active()) {
            return;
        }
        $badge->set_status($badge->is_locked() ? BADGE_STATUS_INACTIVE_LOCKED : BADGE_STATUS_INACTIVE);
    }

    /**
     * Disables every badge of the course, for instance when the course leaves the format.
     */
    protected function deactivate_all(): void {
        global $DB;
        foreach ($DB->get_records(self::TABLE, ['courseid' => $this->courseid]) as $mapping) {
            $badge = $this->load_badge($mapping);
            if ($badge) {
                $this->deactivate($badge);
            }
        }
    }

    /**
     * Active badges of the course with their status for a user.
     *
     * The number of awards is left empty: only the users who follow the progress of the learners may know it.
     *
     * @param int $userid the user id
     * @return array[] the badges, in the order course badges then step badges
     */
    public function export_for_user(int $userid): array {
        global $DB;

        if (!self::badges_available()) {
            return [];
        }
        $context = context_course::instance($this->courseid);
        $sql = "SELECT m.id, m.badgetype, m.sectionid, m.badgeid, b.name, b.description, bi.uniquehash, bi.dateissued
                  FROM {" . self::TABLE . "} m
                  JOIN {badge} b ON b.id = m.badgeid
             LEFT JOIN {badge_issued} bi ON bi.badgeid = b.id AND bi.userid = :userid
                 WHERE m.courseid = :courseid AND b.status IN (:active, :activelocked)
              ORDER BY m.sectionid, m.id";
        $mappings = $DB->get_records_sql($sql, [
            'userid' => $userid,
            'courseid' => $this->courseid,
            'active' => BADGE_STATUS_ACTIVE,
            'activelocked' => BADGE_STATUS_ACTIVE_LOCKED,
        ]);
        $order = array_flip(array_merge(self::COURSE_TYPES, [self::TYPE_STEP, self::TYPE_PART]));
        uasort(
            $mappings,
            fn($a, $b) => [$order[$a->badgetype] ?? 99, $a->sectionid] <=> [$order[$b->badgetype] ?? 99, $b->sectionid],
        );

        $result = [];
        foreach ($mappings as $mapping) {
            $issued = $mapping->uniquehash !== null;
            $url = $issued
                ? new url('/badges/badge.php', ['hash' => $mapping->uniquehash])
                : new url('/badges/overview.php', ['id' => $mapping->badgeid]);
            $result[] = [
                'id' => (int)$mapping->badgeid,
                'type' => $mapping->badgetype,
                'sectionid' => (int)$mapping->sectionid,
                'name' => structure::plain_text(format_string($mapping->name, true, ['context' => $context])),
                'description' => structure::plain_text(format_string($mapping->description, true, ['context' => $context])),
                'imageurl' => url::make_pluginfile_url($context->id, 'badges', 'badgeimage', $mapping->badgeid, '/', 'f3', false)
                    ->out(false),
                'issued' => $issued,
                'dateissued' => $issued ? userdate($mapping->dateissued, get_string('strftimedate', 'langconfig')) : null,
                'issuedcount' => null,
                'url' => $url->out(false),
            ];
        }
        return $result;
    }
}
