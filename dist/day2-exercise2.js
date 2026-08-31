"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getLoginMessage(username, isSuccessful) {
    if (isSuccessful) {
        return "Login succesful";
    }
    else {
        return "Login failed";
    }
}
let message1 = getLoginMessage("TestUser", true);
let message2 = getLoginMessage("Admin", false);
console.log(message1);
console.log(message2);
//# sourceMappingURL=day2-exercise2.js.map