"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let totalTestCases = 20;
let passedTestCases = 2;
let percentage = (passedTestCases / totalTestCases) * 100;
if (percentage >= 90) {
    console.log("Excellent");
}
else if ((percentage < 90) && (percentage >= 75)) {
    console.log("Good");
}
else if ((percentage < 75) && (percentage >= 50)) {
    console.log("Needs Improvement");
}
else {
    console.log("Critical");
}
//# sourceMappingURL=result-classification.js.map