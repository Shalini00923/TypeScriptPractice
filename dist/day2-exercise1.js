"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var TestStatus;
(function (TestStatus) {
    TestStatus[TestStatus["Passed"] = 0] = "Passed";
    TestStatus[TestStatus["Failed"] = 1] = "Failed";
    TestStatus[TestStatus["Skipped"] = 2] = "Skipped";
})(TestStatus || (TestStatus = {}));
let testCase1 = {
    testName: "Test Case1",
    status: TestStatus.Passed
};
let testCase2 = {
    testName: "Test Case2",
    status: TestStatus.Failed
};
let testCase3 = {
    testName: "Test Case3",
    status: TestStatus.Skipped
};
let testResults = [
    testCase1,
    testCase2,
    testCase3
];
for (let test of testResults) {
    console.log("Test Name:", test.testName, "Status:", test.status);
}
//# sourceMappingURL=day2-exercise1.js.map