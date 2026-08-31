"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let testData = [
    "admin",
    "qa_engineer",
    "",
    "test.user",
    "user123"
];
let validCount = 0;
let invalidCount = 0;
for (let username of testData) {
    if ((username.length !== 0) && (username.length >= 5)) {
        validCount++;
        console.log(username + "- Valid User");
    }
    else {
        console.log(username + " - Invalid user");
        invalidCount++;
    }
}
console.log("Valid usernames are: " + validCount);
console.log("Invalid usernames are: " + invalidCount);
//# sourceMappingURL=username-validation.js.map