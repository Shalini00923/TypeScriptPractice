let suiteName: string = "Login Regression Suite"
let totalTestCases: number = 20;
let passedTestCases: number = 17;
let failedTestCases: number = 3;
let executionCompleted: boolean = true;

let totalExecutedTestCases: number = passedTestCases + failedTestCases;
let passPercentage: number = (passedTestCases / totalTestCases) * 100;
let allTestsPassed: boolean = passedTestCases === totalExecutedTestCases;
console.log("Suite Name: "+ suiteName)
console.log("Total Test Cases: " + totalTestCases)
console.log("Passed Test Cases: " + passedTestCases)
console.log("Total Executed: " + totalExecutedTestCases)
console.log("Pass Percentage: " + passPercentage + "%")
console.log("Execution Completed: " + executionCompleted)
console.log("All Tests Passed: " +allTestsPassed)
console.log("Failed Test Cases: " + failedTestCases);