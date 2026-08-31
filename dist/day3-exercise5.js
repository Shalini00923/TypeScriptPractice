"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class LoginService {
    async login(user) {
        if (user.username == "admin" && user.password == "abc@123") {
            return true;
        }
        else
            return false;
    }
    async runLoginTest() {
        let service = new LoginService();
        let user = {
            username: "admin",
            password: "abc@124"
        };
        let result = await service.login(user);
        if (result) {
            console.log("Login Successfuly");
        }
        else {
            throw new Error("Login failed");
        }
    }
}
let service = new LoginService();
service.runLoginTest().catch((error) => {
    console.log(error.message);
});
//# sourceMappingURL=day3-exercise5.js.map