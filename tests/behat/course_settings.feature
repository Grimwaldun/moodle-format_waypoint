@format @format_waypoint
Feature: Teachers adapt the appearance and the badges of a Waypoint course
  In order to match the identity of the institution and motivate the learners
  As a teacher
  I need to change the colours, the banner and the built-in badges of my course

  Background:
    Given the following "users" exist:
      | username | firstname | lastname |
      | teacher1 | Terry     | Teacher  |
      | student1 | Sam       | Student  |
    And the following "courses" exist:
      | fullname | shortname | format   | numsections | enablecompletion |
      | Course 1 | C1        | waypoint | 2           | 1                |
    And the following "course enrolments" exist:
      | user     | course | role           |
      | teacher1 | C1     | editingteacher |
      | student1 | C1     | student        |
    And the following "activities" exist:
      | activity | name          | course | section | completion |
      | page     | Why visualise | C1     | 1       | 1          |
      | page     | Build a chart | C1     | 2       | 1          |
    And I run all adhoc tasks

  Scenario: Colours with a poor contrast are rejected
    Given I am on the "Course 1" "course editing" page logged in as "teacher1"
    And I expand all fieldsets
    When I set the field "Accent colour" to "#FDE68A"
    And I press "Save and display"
    Then I should see "White text on this colour is hard to read"
    When I set the field "Accent colour" to "#0F766E"
    And I press "Save and display"
    Then the "style" attribute of "[data-region='format-waypoint']" "css_element" should contain "--waypoint-accent: #0F766E"

  Scenario: The institution can forbid custom colours
    Given the following config values are set as admin:
      | allowcustomisation | 0       | format_waypoint |
      | accentcolor        | #1D4ED8 | format_waypoint |
    When I am on the "Course 1" "course editing" page logged in as "teacher1"
    And I expand all fieldsets
    Then I should not see "Accent colour"
    And I am on "Course 1" course homepage
    And the "style" attribute of "[data-region='format-waypoint']" "css_element" should contain "--waypoint-accent: #1D4ED8"

  # Unticking a checkbox needs a real browser: without JavaScript the hidden "0" value is not submitted.
  @javascript
  Scenario: Teachers rename and disable the built-in badges
    Given I am on the "Course 1" "course editing" page logged in as "teacher1"
    And I expand all fieldsets
    When I set the following fields to these values:
      | Name of the badge: First steps | Bon départ |
      | Halfway there badge            | 0          |
    And I press "Save and display"
    And I log out
    And I am on the "Course 1" "Course" page logged in as "student1"
    Then I should see "Bon départ" in the ".waypoint-badges" "css_element"
    And I should see "Path completed" in the ".waypoint-badges" "css_element"
    And I should not see "Halfway there" in the ".waypoint-badges" "css_element"

  @javascript
  Scenario: Teachers turn the built-in badges off
    Given I am on the "Course 1" "course editing" page logged in as "teacher1"
    And I expand all fieldsets
    When I set the field "Built-in badges" to "0"
    And I press "Save and display"
    Then "[data-region='waypoint-badge']" "css_element" should not exist

  Scenario: Teachers reach the course badges from the course settings
    Given I am on the "Course 1" "course editing" page logged in as "teacher1"
    And I expand all fieldsets
    When I click on "Manage the badges of the course (image, description, criteria)" "link"
    Then I should see "First steps"
    And I should see "Path completed"

  Scenario: Steps show their estimated duration
    Given I am on the "Course 1" "Course" page logged in as "teacher1"
    And I turn editing mode on
    And I edit the section "1" and I fill the form with:
      | Estimated duration (minutes) | 45 |
    And I turn editing mode off
    Then I should see "45 mins" in the "[data-region='waypoint-step']" "css_element"
