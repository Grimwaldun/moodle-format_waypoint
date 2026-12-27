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
 * Main class and callbacks for the Waypoint course format.
 *
 * @package    format_waypoint
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

require_once($CFG->dirroot . '/course/format/lib.php');

use core\lang_string;
use core\output\inplace_editable;
use format_waypoint\local\badge_manager;
use format_waypoint\local\branding;

/**
 * Waypoint course format: the course is presented as a visual learning path made of steps.
 *
 * @package    format_waypoint
 * @copyright  2026 Waypoint contributors
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class format_waypoint extends core_courseformat\base {
    /** @var string Name of the course edit form element holding the banner draft area. */
    public const BANNER_FIELD = 'waypointbanner_filemanager';

    /** @var string File area used to store the course banner. */
    public const BANNER_FILEAREA = 'banner';

    /** @var string File area used to store the site default banner. */
    public const DEFAULT_BANNER_FILEAREA = 'defaultbanner';

    /** @var string Layout where steps are drawn as a connected path. */
    public const LAYOUT_PATH = 'path';

    /** @var string Layout where steps are drawn as a grid of cards. */
    public const LAYOUT_GRID = 'grid';

    /** @var string Subsections are merged into their step. */
    public const SUBSECTIONS_MERGED = 'merged';

    /** @var string Subsections are shown as groups of activities inside their step. */
    public const SUBSECTIONS_GROUPS = 'groups';

    /** @var string Subsections are shown as the milestones of a small path inside their step. */
    public const SUBSECTIONS_STEPS = 'steps';

    #[\Override]
    public function uses_sections() {
        return true;
    }

    #[\Override]
    public function uses_course_index() {
        return true;
    }

    #[\Override]
    public function uses_indentation(): bool {
        return false;
    }

    #[\Override]
    public static function uses_linear_navigation(): bool {
        return true;
    }

    #[\Override]
    public function get_section_name($section) {
        $section = $this->get_section($section);
        if ((string)$section->name !== '') {
            return format_string($section->name, true, ['context' => context_course::instance($this->courseid)]);
        }
        return $this->get_default_section_name($section);
    }

    #[\Override]
    public function get_default_section_name($section) {
        $section = $this->get_section($section);
        if ($section->sectionnum == 0) {
            return get_string('section0name', 'format_waypoint');
        }
        return get_string('stepdefaultname', 'format_waypoint', $section->sectionnum);
    }

    #[\Override]
    public function page_title(): string {
        return get_string('sectionoutline');
    }

    #[\Override]
    public function get_view_url($section, $options = []) {
        $course = $this->get_course();
        $section = (is_null($section) || $section instanceof section_info)
            ? $section
            : $this->get_section($section, IGNORE_MISSING);

        if (array_key_exists('pagesectionid', $options)) {
            $pagesectionid = $options['pagesectionid'] ?? null;
            $pagesection = $pagesectionid
                ? $this->get_modinfo()->get_section_info_by_id($pagesectionid, IGNORE_MISSING)
                : null;
        } else if ($options['navigation'] ?? false) {
            $pagesection = ($section && $section->get_component_instance())
                ? $section->get_component_instance()->get_parent_section()
                : $section;
        } else {
            $pagesection = null;
        }

        if (is_null($pagesection)) {
            $url = new moodle_url('/course/view.php', ['id' => $course->id]);
        } else {
            $url = new moodle_url('/course/section.php', ['id' => $pagesection->id]);
        }

        if ($section && ($section->id != $pagesection?->id)) {
            $url->set_anchor('section-' . $section->section);
        }
        return $url;
    }

    #[\Override]
    public function supports_ajax() {
        $ajaxsupport = new stdClass();
        $ajaxsupport->capable = true;
        return $ajaxsupport;
    }

    #[\Override]
    public function supports_components() {
        return true;
    }

    #[\Override]
    public function supports_news() {
        return true;
    }

    #[\Override]
    public function get_default_blocks() {
        return [
            BLOCK_POS_LEFT => [],
            BLOCK_POS_RIGHT => [],
        ];
    }

    #[\Override]
    public function can_delete_section($section) {
        return true;
    }

    #[\Override]
    public function allow_stealth_module_visibility($cm, $section) {
        return !$section->section || $section->visible;
    }

    #[\Override]
    public function get_required_jsfiles(): array {
        return [];
    }

    #[\Override]
    public function get_config_for_external() {
        return $this->get_format_options();
    }

    /**
     * Definitions of the course level options of the format.
     *
     * @param bool $foreditform whether the definitions are requested to build the course edit form
     * @return array the option definitions
     */
    #[\Override]
    public function course_format_options($foreditform = false) {
        $config = get_config('format_waypoint');
        $options = [
            'layout' => ['default' => self::LAYOUT_PATH, 'type' => PARAM_ALPHA],
            'showresume' => ['default' => 1, 'type' => PARAM_BOOL],
            'focusmode' => ['default' => 1, 'type' => PARAM_BOOL],
            'accentcolor' => ['default' => '', 'type' => PARAM_TEXT],
            'bannercolor' => ['default' => '', 'type' => PARAM_TEXT],
            'bannerheight' => ['default' => branding::HEIGHT_NORMAL, 'type' => PARAM_ALPHA],
            'bannerposition' => ['default' => branding::POSITION_CENTER, 'type' => PARAM_ALPHA],
            'badgesenabled' => ['default' => (int)($config->defaultbadges ?? 1), 'type' => PARAM_BOOL],
        ];
        foreach (badge_manager::COURSE_TYPES as $type) {
            $options['badge' . $type] = ['default' => 1, 'type' => PARAM_BOOL];
            $options['badge' . $type . 'name'] = ['default' => '', 'type' => PARAM_TEXT];
        }
        $options['stepbadges'] = ['default' => 0, 'type' => PARAM_BOOL];
        $options['partbadges'] = ['default' => 0, 'type' => PARAM_BOOL];
        $options['subsectiondisplay'] = ['default' => self::SUBSECTIONS_GROUPS, 'type' => PARAM_ALPHA];

        if (!$foreditform) {
            return $options;
        }

        $edit = [
            'layout' => [
                'label' => new lang_string('layout', 'format_waypoint'),
                'element_type' => 'select',
                'element_attributes' => [[
                    self::LAYOUT_PATH => new lang_string('layoutpath', 'format_waypoint'),
                    self::LAYOUT_GRID => new lang_string('layoutgrid', 'format_waypoint'),
                ]],
                'help' => 'layout',
            ],
            'showresume' => [
                'label' => new lang_string('showresume', 'format_waypoint'),
                'element_type' => 'advcheckbox',
            ],
            'focusmode' => [
                'label' => new lang_string('focusmode', 'format_waypoint'),
                'element_type' => 'advcheckbox',
                'help' => 'focusmode',
            ],
        ];

        $edit['subsectiondisplay'] = [
            'label' => new lang_string('subsectiondisplay', 'format_waypoint'),
            'element_type' => 'select',
            'element_attributes' => [[
                self::SUBSECTIONS_GROUPS => new lang_string('subsectiondisplaygroups', 'format_waypoint'),
                self::SUBSECTIONS_STEPS => new lang_string('subsectiondisplaysteps', 'format_waypoint'),
                self::SUBSECTIONS_MERGED => new lang_string('subsectiondisplaymerged', 'format_waypoint'),
            ]],
            'help' => 'subsectiondisplay',
        ];

        if (branding::customisation_allowed()) {
            $edit['accentcolor'] = [
                'label' => new lang_string('accentcolor', 'format_waypoint'),
                'element_type' => 'text',
                'element_attributes' => [['size' => 8, 'placeholder' => branding::get_site_accent()]],
                'help' => 'accentcolor',
            ];
            $edit['bannercolor'] = [
                'label' => new lang_string('bannercolor', 'format_waypoint'),
                'element_type' => 'text',
                'element_attributes' => [['size' => 8, 'placeholder' => branding::get_site_banner_colour()]],
                'help' => 'bannercolor',
            ];
        } else {
            $edit['accentcolor'] = ['label' => '', 'element_type' => 'hidden'];
            $edit['bannercolor'] = ['label' => '', 'element_type' => 'hidden'];
        }

        $edit['bannerheight'] = [
            'label' => new lang_string('bannerheight', 'format_waypoint'),
            'element_type' => 'select',
            'element_attributes' => [[
                branding::HEIGHT_NONE => new lang_string('bannerheightnone', 'format_waypoint'),
                branding::HEIGHT_COMPACT => new lang_string('bannerheightcompact', 'format_waypoint'),
                branding::HEIGHT_NORMAL => new lang_string('bannerheightnormal', 'format_waypoint'),
                branding::HEIGHT_LARGE => new lang_string('bannerheightlarge', 'format_waypoint'),
            ]],
        ];
        $edit['bannerposition'] = [
            'label' => new lang_string('bannerposition', 'format_waypoint'),
            'element_type' => 'select',
            'element_attributes' => [[
                branding::POSITION_CENTER => new lang_string('bannerpositioncenter', 'format_waypoint'),
                branding::POSITION_TOP => new lang_string('bannerpositiontop', 'format_waypoint'),
                branding::POSITION_BOTTOM => new lang_string('bannerpositionbottom', 'format_waypoint'),
            ]],
        ];

        if ($this->can_choose_badges()) {
            $edit['badgesenabled'] = [
                'label' => new lang_string('badgesenabled', 'format_waypoint'),
                'element_type' => 'advcheckbox',
                'help' => 'badgesenabled',
            ];
            foreach (badge_manager::COURSE_TYPES as $type) {
                $edit['badge' . $type] = [
                    'label' => new lang_string('badgetype_' . $type, 'format_waypoint'),
                    'element_type' => 'advcheckbox',
                    'element_attributes' => [get_string('badgetype_' . $type . '_desc', 'format_waypoint')],
                ];
                $edit['badge' . $type . 'name'] = [
                    'label' => new lang_string(
                        'badgecustomname',
                        'format_waypoint',
                        get_string('badgedefaultname_' . $type, 'format_waypoint'),
                    ),
                    'element_type' => 'text',
                    'element_attributes' => [[
                        'size' => 40,
                        'placeholder' => get_string('badgedefaultname_' . $type, 'format_waypoint'),
                    ]],
                ];
            }
            $edit['stepbadges'] = [
                'label' => new lang_string('stepbadges', 'format_waypoint'),
                'element_type' => 'advcheckbox',
                'help' => 'stepbadges',
            ];
            $edit['partbadges'] = [
                'label' => new lang_string('partbadges', 'format_waypoint'),
                'element_type' => 'advcheckbox',
                'help' => 'partbadges',
            ];
        } else {
            foreach (badge_manager::get_option_names() as $name) {
                $edit[$name] = ['label' => '', 'element_type' => 'hidden'];
            }
        }

        return array_merge_recursive($options, $edit);
    }

    /**
     * Definitions of the section level options of the format.
     *
     * @param bool $foreditform whether the definitions are requested to build the section edit form
     * @return array the option definitions
     */
    #[\Override]
    public function section_format_options($foreditform = false) {
        $options = [
            // Cached with the course structure, so that showing the path does not read the options of each section.
            'estimatedduration' => ['default' => 0, 'type' => PARAM_INT, 'cache' => true],
            'stepbadge' => ['default' => 0, 'type' => PARAM_BOOL, 'cache' => true],
        ];
        if (!$foreditform) {
            return $options;
        }
        $edit = [
            'estimatedduration' => [
                'label' => new lang_string('estimatedduration', 'format_waypoint'),
                'element_type' => 'text',
                'element_attributes' => [['size' => 4]],
                'help' => 'estimatedduration',
            ],
            'stepbadge' => ['label' => '', 'element_type' => 'hidden'],
        ];
        if ($this->can_choose_badges()) {
            $edit['stepbadge'] = [
                'label' => new lang_string('stepbadge', 'format_waypoint'),
                'element_type' => 'advcheckbox',
                'help' => 'stepbadge',
            ];
        }
        return array_merge_recursive($options, $edit);
    }

    /**
     * Whether the badge options are offered to the current user.
     *
     * The category of a course that does not exist yet is unknown here: the options are then checked when they are saved.
     *
     * @return bool
     */
    protected function can_choose_badges(): bool {
        return badge_manager::badges_available() && (!$this->courseid || badge_manager::can_configure($this->courseid));
    }

    /**
     * Adds the format elements, the banner picker and the badge shortcuts to the edit forms.
     *
     * @param MoodleQuickForm $mform the form the elements are added to
     * @param bool $forsection whether this is the section edit form
     * @return array the added elements
     */
    #[\Override]
    public function create_edit_form_elements(&$mform, $forsection = false) {
        global $CFG, $COURSE;

        $elements = parent::create_edit_form_elements($mform, $forsection);
        if ($forsection) {
            return $elements;
        }

        if (empty($COURSE->id) || $COURSE->id == SITEID) {
            $courseconfig = get_config('moodlecourse');
            $element = $mform->addElement('hidden', 'numsections');
            $mform->setType('numsections', PARAM_INT);
            $mform->setDefault('numsections', $courseconfig->numsections);
            array_unshift($elements, $element);
        }

        if (!branding::banner_enforced()) {
            $draftitemid = file_get_submitted_draft_itemid(self::BANNER_FIELD);
            $context = $this->courseid ? context_course::instance($this->courseid) : null;
            file_prepare_draft_area(
                $draftitemid,
                $context?->id,
                'format_waypoint',
                self::BANNER_FILEAREA,
                0,
                self::get_banner_filemanager_options(),
            );
            $elements[] = $mform->addElement(
                'filemanager',
                self::BANNER_FIELD,
                get_string('banner', 'format_waypoint'),
                null,
                self::get_banner_filemanager_options(),
            );
            $mform->addHelpButton(self::BANNER_FIELD, 'banner', 'format_waypoint');
            $mform->setDefault(self::BANNER_FIELD, $draftitemid);
            // Move the banner picker right after the banner colour.
            $this->move_element_after($mform, $elements, self::BANNER_FIELD, 'bannercolor');
        }

        if ($this->courseid && $this->can_choose_badges()) {
            require_once($CFG->libdir . '/badgeslib.php');
            $url = new moodle_url('/badges/index.php', ['type' => BADGE_TYPE_COURSE, 'id' => $this->courseid]);
            $elements[] = $mform->addElement(
                'static',
                'waypointmanagebadges',
                '',
                html_writer::link($url, get_string('managecoursebadges', 'format_waypoint')),
            );
            $this->move_element_after($mform, $elements, 'waypointmanagebadges', 'partbadges');
        }

        return $elements;
    }

    /**
     * Moves an element of the returned element list right after another one.
     *
     * The course edit form inserts the returned elements in order, so reordering the list is enough.
     *
     * @param MoodleQuickForm $mform the form
     * @param array $elements the list of elements, updated in place
     * @param string $name the element to move
     * @param string $after the element it must follow
     */
    protected function move_element_after(MoodleQuickForm $mform, array &$elements, string $name, string $after): void {
        $names = array_map(fn($element) => $element->getName(), $elements);
        $from = array_search($name, $names, true);
        $to = array_search($after, $names, true);
        if ($from === false || $to === false) {
            return;
        }
        $element = $elements[$from];
        array_splice($elements, $from, 1);
        $to = array_search($after, array_map(fn($el) => $el->getName(), $elements), true);
        array_splice($elements, $to + 1, 0, [$element]);
    }

    /**
     * Options of the banner file manager.
     *
     * @return array
     */
    public static function get_banner_filemanager_options(): array {
        return [
            'subdirs' => 0,
            'maxfiles' => 1,
            'accepted_types' => ['web_image'],
            'maxbytes' => get_max_upload_file_size(),
        ];
    }

    #[\Override]
    public function edit_form_validation($data, $files, $errors) {
        $errors = parent::edit_form_validation($data, $files, $errors);
        foreach (['accentcolor', 'bannercolor'] as $field) {
            if (empty($data[$field])) {
                continue;
            }
            $colour = branding::normalise_colour((string)$data[$field]);
            if ($colour === null) {
                $errors[$field] = get_string('error:invalidcolour', 'format_waypoint');
            } else if (branding::contrast_enforced() && !branding::has_sufficient_contrast($colour)) {
                $errors[$field] = get_string('error:lowcontrast', 'format_waypoint', (object)[
                    'ratio' => format_float(branding::contrast_ratio($colour, '#FFFFFF'), 1),
                    'minimum' => format_float(branding::MIN_CONTRAST, 1),
                ]);
            }
        }
        foreach (badge_manager::COURSE_TYPES as $type) {
            $field = 'badge' . $type . 'name';
            if (!empty($data[$field]) && core_text::strlen(trim($data[$field])) > 255) {
                $errors[$field] = get_string('maximumchars', '', 255);
            }
        }
        return $errors;
    }

    /**
     * Saves the course options, the banner and synchronises the course badges.
     *
     * @param stdClass|array $data the submitted data
     * @param stdClass|null $oldcourse the course before the update, if any
     * @return bool whether any option changed
     */
    #[\Override]
    public function update_course_format_options($data, $oldcourse = null) {
        $data = (array)$data;
        if ($oldcourse !== null) {
            $oldcourse = (array)$oldcourse;
            foreach (array_keys($this->course_format_options()) as $key) {
                if (!array_key_exists($key, $data) && array_key_exists($key, $oldcourse)) {
                    $data[$key] = $oldcourse[$key];
                }
            }
        }

        // Badges are created and enabled from these options, so they need the capabilities of the core badge pages.
        if ($this->courseid && !badge_manager::can_configure($this->courseid)) {
            $data = array_diff_key($data, array_flip(badge_manager::get_option_names()));
        }

        foreach (['accentcolor', 'bannercolor'] as $field) {
            if (array_key_exists($field, $data)) {
                $data[$field] = branding::normalise_colour((string)$data[$field]) ?? '';
            }
        }
        $displays = [self::SUBSECTIONS_MERGED, self::SUBSECTIONS_GROUPS, self::SUBSECTIONS_STEPS];
        if (array_key_exists('subsectiondisplay', $data) && !in_array($data['subsectiondisplay'], $displays, true)) {
            $data['subsectiondisplay'] = self::SUBSECTIONS_GROUPS;
        }
        if (array_key_exists('layout', $data) && !in_array($data['layout'], [self::LAYOUT_PATH, self::LAYOUT_GRID], true)) {
            $data['layout'] = self::LAYOUT_PATH;
        }
        foreach (badge_manager::COURSE_TYPES as $type) {
            $field = 'badge' . $type . 'name';
            if (array_key_exists($field, $data)) {
                $data[$field] = trim(clean_param((string)$data[$field], PARAM_TEXT));
            }
        }

        $changed = $this->update_format_options($data);

        if ($this->courseid && !empty($data[self::BANNER_FIELD])) {
            file_save_draft_area_files(
                $data[self::BANNER_FIELD],
                context_course::instance($this->courseid)->id,
                'format_waypoint',
                self::BANNER_FILEAREA,
                0,
                self::get_banner_filemanager_options(),
            );
        }

        if ($this->courseid) {
            (new badge_manager($this->courseid))->sync($this);
        }
        return $changed;
    }

    #[\Override]
    public function update_section_format_options($data) {
        $data = (array)$data;
        if (array_key_exists('estimatedduration', $data)) {
            $data['estimatedduration'] = max(0, (int)$data['estimatedduration']);
        }
        if ($this->courseid && array_key_exists('stepbadge', $data) && !badge_manager::can_configure($this->courseid)) {
            unset($data['stepbadge']);
        }
        $id = $data['id'] ?? null;
        $before = $id && $this->courseid ? $this->get_format_options((object)['id' => $id])['stepbadge'] : 0;
        $changed = parent::update_section_format_options($data);
        // Only choosing or removing the badge of the step is applied at once. The other changes, such as a new name,
        // are handled by the task queued when the section is updated.
        if ($this->courseid && array_key_exists('stepbadge', $data) && (bool)$data['stepbadge'] !== (bool)$before) {
            (new badge_manager($this->courseid))->sync($this);
        }
        return $changed;
    }

    #[\Override]
    public function section_action($section, $action, $sr) {
        global $PAGE;

        $rv = parent::section_action($section, $action, $sr);
        $renderer = $PAGE->get_renderer('format_waypoint');

        if (!($section instanceof section_info)) {
            $section = course_modinfo::instance($this->courseid)->get_section_info($section->section);
        }
        $elementclass = $this->get_output_classname('content\\section\\availability');
        $availability = new $elementclass($this, $section);
        $rv['section_availability'] = $renderer->render($availability);
        return $rv;
    }

    #[\Override]
    public function delete_format_data() {
        parent::delete_format_data();
        badge_manager::delete_course_mappings($this->courseid);
    }
}

/**
 * Implements callback inplace_editable() allowing to edit values in-place.
 *
 * @param string $itemtype the type of the edited item
 * @param int $itemid the edited item id
 * @param mixed $newvalue the new value
 * @return inplace_editable|null
 */
function format_waypoint_inplace_editable($itemtype, $itemid, $newvalue) {
    global $DB, $CFG;
    require_once($CFG->dirroot . '/course/lib.php');
    if ($itemtype === 'sectionname' || $itemtype === 'sectionnamenl') {
        $section = $DB->get_record_sql(
            'SELECT s.* FROM {course_sections} s JOIN {course} c ON s.course = c.id WHERE s.id = ? AND c.format = ?',
            [$itemid, 'waypoint'],
            MUST_EXIST,
        );
        return course_get_format($section->course)->inplace_editable_update_section_name($section, $itemtype, $newvalue);
    }
    return null;
}

/**
 * Serves the banners of the format.
 *
 * @param stdClass $course the course object
 * @param stdClass|null $cm the course module object
 * @param context $context the context
 * @param string $filearea the name of the file area
 * @param array $args extra arguments (itemid, path)
 * @param bool $forcedownload whether or not force download
 * @param array $options additional options affecting the file serving
 * @return bool false if the file is not found, does not return if found
 */
function format_waypoint_pluginfile($course, $cm, $context, $filearea, $args, $forcedownload, array $options = []) {
    if ($filearea === format_waypoint::BANNER_FILEAREA) {
        if ($context->contextlevel != CONTEXT_COURSE) {
            return false;
        }
        require_course_login($course, true, null, false);
    } else if ($filearea === format_waypoint::DEFAULT_BANNER_FILEAREA) {
        if ($context->contextlevel != CONTEXT_SYSTEM) {
            return false;
        }
        require_login(null, false);
    } else {
        return false;
    }

    $itemid = (int)array_shift($args);
    $filename = array_pop($args);
    $filepath = $args ? '/' . implode('/', $args) . '/' : '/';

    $file = get_file_storage()->get_file($context->id, 'format_waypoint', $filearea, $itemid, $filepath, $filename);
    if (!$file || $file->is_directory()) {
        return false;
    }
    send_stored_file($file, DAYSECS, 0, $forcedownload, $options);
}
