@format @format_waypoint @mod_subsection
Feature: Learners follow the parts of a step made of subsections
  In order to find my way in a long step
  As a learner
  I need to see the subsections of a step as its parts

  Background:
    Given I enable "subsection" "mod" plugin
    And the following "users" exist:
      | username | firstname | lastname |
      | student1 | Sam       | Student  |
      | teacher1 | Terry     | Teacher  |
    And the following "courses" exist:
      | fullname | shortname | format   | numsections | enablecompletion |
      | Course 1 | C1        | waypoint | 2           | 1                |
    And the following "course enrolments" exist:
      | user     | course | role           |
      | student1 | C1     | student        |
      | teacher1 | C1     | editingteacher |
    And the following "activities" exist:
      | activity   | name         | course | idnumber | section | completion |
      | page       | Introduction | C1     | intro    | 1       | 1          |
      | subsection | Charts       | C1     | charts   | 1       | 0          |
      | subsection | Dashboards   | C1     | dashb    | 1       | 0          |
      | page       | Bar charts   | C1     | bars     | 3       | 1          |
      | page       | Pie charts   | C1     | pies     | 3       | 1          |
      | page       | First board  | C1     | board    | 4       | 1          |
      | page       | Next step    | C1     | next     | 2       | 1          |
    And I run all adhoc tasks

  Scenario: Learners without JavaScript see the activities grouped by part
    When I am on the "Course 1" "Course" page logged in as "student1"
    Then I should see "Charts" in the "[data-region='waypoint-step'] [data-region='waypoint-part-group']:nth-child(2)" "css_element"
    And I should see "Bar charts" in the "[data-region='waypoint-step'] [data-region='waypoint-part-group']:nth-child(2)" "css_element"
    And I should see "First board" in the "[data-region='waypoint-step'] [data-region='waypoint-part-group']:nth-child(3)" "css_element"

  @javascript
  Scenario: Learners open and close the parts of the current step
    Given I am on the "Introduction" "page activity" page logged in as "student1"
    And I toggle the manual completion state of "Introduction"
    When I am on "Course 1" course homepage
    Then I should see "2 parts" in the "[data-region='waypoint-step'][data-status='current']" "css_element"
    And "[data-region='waypoint-segments']" "css_element" should exist
    And I should see "Step 1 › Charts" in the "[data-region='waypoint-resume']" "css_element"
    And I should see "Bar charts" in the "[data-region='waypoint-current']" "css_element"
    And I should not see "First board" in the "[data-region='waypoint-current']" "css_element"
    When I click on "Dashboards" "button" in the "[data-region='waypoint-current']" "css_element"
    Then I should see "First board" in the "[data-region='waypoint-current']" "css_element"

  @javascript
  Scenario: Teachers show the parts as a small path
    Given I am on the "Course 1" "course editing" page logged in as "teacher1"
    And I expand all fieldsets
    And I set the field "Subsections" to "Small path inside the step"
    And I press "Save and display"
    And I log out
    When I am on the "Course 1" "Course" page logged in as "student1"
    Then "[data-region='waypoint-partpath']" "css_element" should exist
    And I should see "Bar charts" in the "[data-region='waypoint-current']" "css_element"
    When I click on "Dashboards" "button" in the "[data-region='waypoint-partpath']" "css_element"
    Then I should see "First board" in the "[data-region='waypoint-current']" "css_element"
    And I should not see "Bar charts" in the "[data-region='waypoint-current']" "css_element"

  @javascript
  Scenario: Teachers merge the parts into their step
    Given I am on the "Course 1" "course editing" page logged in as "teacher1"
    And I expand all fieldsets
    And I set the field "Subsections" to "Merged into the step"
    And I press "Save and display"
    And I log out
    When I am on the "Course 1" "Course" page logged in as "student1"
    Then "[data-region='waypoint-part']" "css_element" should not exist
    And I should see "First board" in the "[data-region='waypoint-current']" "css_element"

  @javascript
  Scenario: Learners earn a badge for each part
    Given I am on the "Course 1" "course editing" page logged in as "teacher1"
    And I expand all fieldsets
    And I set the field "Part badges" to "1"
    And I press "Save and display"
    And I log out
    When I am on the "Bar charts" "page activity" page logged in as "student1"
    And I toggle the manual completion state of "Bar charts"
    And I am on the "Pie charts" "page activity" page
    And I toggle the manual completion state of "Pie charts"
    And I am on "Course 1" course homepage
    Then I should see "Part completed: Charts" in the "[data-region='waypoint-badges']" "css_element"
    And I should see "Earned on" in the "[data-region='waypoint-badges'] [data-region='waypoint-badge']:nth-child(4)" "css_element"
