"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function waitForApiResponse() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("API Response received");
        }, 2000);
    });
}
waitForApiResponse().then((response) => {
    console.log(response);
});
console.log("Waiting for API...");
//# sourceMappingURL=day3-exercise4.js.map