@format @format_waypoint
Feature: Learners follow their progress on the learning path
  In order to know what to do next
  As a learner
  I need to see the steps of the course, my progress and the next activity

  Background:
    Given the following "users" exist:
      | username | firstname | lastname |
      | student1 | Sam       | Student  |
      | teacher1 | Terry     | Teacher  |
    And the following "courses" exist:
      | fullname | shortname | format   | numsections | enablecompletion |
      | Course 1 | C1        | waypoint | 3           | 1                |
    And the following "course enrolments" exist:
      | user     | course | role           |
      | student1 | C1     | student        |
      | teacher1 | C1     | editingteacher |
    And the following "activities" exist:
      | activity | name          | course | section | completion |
      | page     | Why visualise | C1     | 1       | 1          |
      | page     | Chart types   | C1     | 1       | 1          |
      | page     | Build a chart | C1     | 2       | 1          |
      | page     | Final project | C1     | 3       | 1          |
    And I run all adhoc tasks

  Scenario: Learners without JavaScript see the steps and the next activity
    When I am on the "Course 1" "Course" page logged in as "student1"
    Then I should see "Your learning path"
    And I should see "Why visualise" in the "[data-region='waypoint-step'][data-status='current']" "css_element"
    And I should see "Why visualise" in the "[data-action='waypoint-resume']" "css_element"
    And "[data-region='waypoint-badge']" "css_element" should exist
    And I should see "Participants" in the ".waypoint-secondary-navigation" "css_element"

  @javascript
  Scenario: Learners see their progress and resume where they left off
    Given I am on the "Course 1" "Course" page logged in as "student1"
    Then I should see "Course 1" in the "[data-region='waypoint-hero']" "css_element"
    And ".page-context-header" "css_element" should not be visible
    And "[data-region='waypoint-hero']" "css_element" should appear before ".waypoint-secondary-navigation" "css_element"
    And I should see "Participants" in the ".waypoint-secondary-navigation" "css_element"
    And I should see "Why visualise" in the "[data-region='waypoint-resume']" "css_element"
    And I should see "In progress" in the "[data-region='waypoint-step'][data-status='current']" "css_element"
    And I should see "Step 2" in the "[data-region='waypoint-map']" "css_element"
    And I should see "Why visualise" in the "[data-region='waypoint-current']" "css_element"
    When I am on the "Why visualise" "page activity" page
    And I toggle the manual completion state of "Why visualise"
    And I am on "Course 1" course homepage
    Then I should see "Chart types" in the "[data-region='waypoint-resume']" "css_element"

  @javascript @accessibility
  Scenario: The learning path meets the accessibility standards
    Given I am on the "Course 1" "Course" page logged in as "student1"
    Then the page should meet accessibility standards

  @javascript
  Scenario: Learners switch between the path and the grid
    Given I am on the "Course 1" "Course" page logged in as "student1"
    And ".waypoint-steps-path" "css_element" should exist
    When I click on "Grid" "button" in the "[data-region='waypoint-map']" "css_element"
    Then ".waypoint-steps-grid" "css_element" should exist
    And ".waypoint-steps-path" "css_element" should not exist

  @javascript
  Scenario: Learners earn the built-in badges, which are Moodle badges
    Given I am on the "Course 1" "Course" page logged in as "student1"
    And I should see "Not earned yet" in the "[data-region='waypoint-badges']" "css_element"
    When I am on the "Why visualise" "page activity" page
    And I toggle the manual completion state of "Why visualise"
    And I am on the "Chart types" "page activity" page
    And I toggle the manual completion state of "Chart types"
    And I am on "Course 1" course homepage
    Then I should see "Earned on" in the "[data-region='waypoint-badge']" "css_element"
    And I should see "Completed" in the "[data-region='waypoint-step'][data-status='done']" "css_element"
    And I click on "First steps" "link" in the "[data-region='waypoint-badges']" "css_element"
    And I should see "First steps"
    And I should see "Awarded for completing the first step of the learning path."

  @javascript
  Scenario: Teachers see the progress of the learners
    Given I am on the "Why visualise" "page activity" page logged in as "student1"
    And I toggle the manual completion state of "Why visualise"
    And I am on the "Chart types" "page activity" page
    And I toggle the manual completion state of "Chart types"
    And I log out
    When I am on the "Course 1" "Course" page logged in as "teacher1"
    Then I should see "1 learner enrolled" in the "[data-region='waypoint-insights']" "css_element"
    And I should see "Completed by 100 % of learners" in the "[data-region='waypoint-map'] li:first-child" "css_element"
    And I should see "Completed by 0 % of learners" in the "[data-region='waypoint-map'] li:nth-child(2)" "css_element"

  @javascript
  Scenario: Teachers edit the course with the standard course editor
    Given I am on the "Course 1" "Course" page logged in as "teacher1"
    When I turn editing mode on
    Then "[data-region='format-waypoint-editing']" "css_element" should exist
    And I should see "Why visualise" in the "Step 1" "section"
    And "[data-region='waypoint-map']" "css_element" should not exist

  @javascript
  Scenario: Learners read the texts of a step and tick them
    Given the following "activities" exist:
      | activity | name    | intro               | course | section | completion |
      | label    | Reading | Read this carefully | C1     | 1       | 1          |
      | label    | Welcome | Welcome to you all  | C1     | 0       | 0          |
    When I am on the "Course 1" "Course" page logged in as "student1"
    Then I should see "Welcome to you all" in the "[data-region='waypoint-general']" "css_element"
    And I should see "Read this carefully" in the "[data-region='waypoint-current']" "css_element"
    When I click on "Mark as done" "button" in the "[data-region='waypoint-current']" "css_element"
    Then I should see "Mark as not done" in the "[data-region='waypoint-current']" "css_element"
