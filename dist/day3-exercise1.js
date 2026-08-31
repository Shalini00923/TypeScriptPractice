"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class LoginPage {
    baseUrl;
    pageName;
    environment;
    constructor(baseUrl, pageName, environment) {
        this.baseUrl = baseUrl;
        this.pageName = pageName;
        this.environment = environment;
    }
    openLoginPage() {
        return `${this.baseUrl}/login`;
    }
    getPageDetails() {
        return `Page Name: ${this.pageName},Environment: ${this.environment}`;
    }
}
let login = new LoginPage("https://demo.com", "Login Page", "QA");
console.log(login.getPageDetails());
console.log(login.openLoginPage());
console.log(login.pageName);
//# sourceMappingURL=day3-exercise1.js.map