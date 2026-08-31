"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let suiteName = "Login Regression Suite";
let totalTestCases = 20;
let passedTestCases = 17;
let failedTestCases = 3;
let executionCompleted = true;
let totalExecutedTestCases = passedTestCases + failedTestCases;
let passPercentage = (passedTestCases / totalTestCases) * 100;
let allTestsPassed = passedTestCases === totalExecutedTestCases;
console.log("Suite Name: " + suiteName);
console.log("Total Test Cases: " + totalTestCases);
console.log("Passed Test Cases: " + passedTestCases);
console.log("Total Executed: " + totalExecutedTestCases);
console.log("Pass Percentage: " + passPercentage + "%");
console.log("Execution Completed: " + executionCompleted);
console.log("All Tests Passed: " + allTestsPassed);
console.log("Failed Test Cases: " + failedTestCases);
//# sourceMappingURL=test-summary.js.map