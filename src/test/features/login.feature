Feature: User Authentication tests

  Scenario: Login should be success
    Given User navigates to the application
    And User enter the username as "Admin"
    And User enter the password as "admin123"
    When User click on the login button
    Then Login should be success
