
class LoginPage{

    constructor(
        private baseUrl:string, 
        public pageName: string, 
        protected environment:string
    ){
    }
    openLoginPage(){
            return `${this.baseUrl}/login`;
        }
    getPageDetails(){
            return `Page Name: ${this.pageName},Environment: ${this.environment}`

        }
    
   
}

let login = new LoginPage(
     "https://demo.com",
    "Login Page",
    "QA"
);

console.log(login.getPageDetails())
console.log(login.openLoginPage())
console.log(login.pageName);