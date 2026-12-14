@format @format_waypoint @javascript
Feature: Learners work on one step at a time in focus mode
  In order to concentrate on the current step
  As a learner
  I need to go through the activities of a step one at a time

  Background:
    Given the following "users" exist:
      | username | firstname | lastname |
      | student1 | Sam       | Student  |
    And the following "courses" exist:
      | fullname | shortname | format   | numsections | enablecompletion |
      | Course 1 | C1        | waypoint | 2           | 1                |
    And the following "course enrolments" exist:
      | user     | course | role    |
      | student1 | C1     | student |
    And the following "activities" exist:
      | activity | name          | course | section | completion |
      | page     | Why visualise | C1     | 1       | 1          |
      | page     | Chart types   | C1     | 1       | 1          |
      | page     | Build a chart | C1     | 2       | 1          |

  Scenario: Learners move through the activities of the current step
    Given I am on the "Course 1" "Course" page logged in as "student1"
    When I click on "Open in focus mode" "link"
    Then I should see "Why visualise" in the "[data-region='waypoint-focus-activity']" "css_element"
    And "[data-region='waypoint-map']" "css_element" should not exist
    When I click on "Next" "button" in the ".waypoint-focus-footer" "css_element"
    Then I should see "Chart types" in the "[data-region='waypoint-focus-activity']" "css_element"
    And I should see "Next step: Step 2" in the ".waypoint-focus-footer" "css_element"
    When I click on "Open the activity" "link"
    Then I should see "Chart types" in the "page-header" "region"

  @accessibility
  Scenario: The focus mode meets the accessibility standards
    Given I am on the "Course 1" "Course" page logged in as "student1"
    When I click on "Open in focus mode" "link"
    Then the page should meet accessibility standards

  Scenario: Learners go back to the path
    Given I am on the "Course 1" "Course" page logged in as "student1"
    And I click on "Open in focus mode" "link"
    When I click on "Back to the path" "link"
    Then "[data-region='waypoint-map']" "css_element" should exist

  Scenario: Teachers can turn the focus mode off
    Given the following "users" exist:
      | username | firstname | lastname |
      | teacher1 | Terry     | Teacher  |
    And the following "course enrolments" exist:
      | user     | course | role           |
      | teacher1 | C1     | editingteacher |
    And I am on the "Course 1" "course editing" page logged in as "teacher1"
    And I expand all fieldsets
    And I set the field "Focus mode" to "0"
    And I press "Save and display"
    When I am on the "Course 1" "Course" page logged in as "student1"
    Then I should not see "Open in focus mode"
