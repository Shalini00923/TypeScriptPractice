"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function verifyPageTitle(actualTitle, expectedTitle) {
    if (actualTitle !== expectedTitle) {
        throw new Error(`Exepect Title ${expectedTitle} but Actual Title ${actualTitle}`);
    }
}
try {
    verifyPageTitle("Home", "new");
}
catch (error) {
    if (error instanceof Error) {
        console.log(error.message);
        console.log("Capturing execution logs...");
    }
    throw error;
}
//# sourceMappingURL=day3-exercise3.js.map