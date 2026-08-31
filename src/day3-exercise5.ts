

type User = {
 
    username: string;
    password: string;
}

class LoginService {
    async login(user: User): Promise<boolean>{

        if (user.username == "admin" && user.password=="abc@123"){
            return true;
        }

        else
            return false;
        
    }

    async runLoginTest(){
     let service = new LoginService();
    

     let user:User = {
        username: "admin",
        password: "abc@124"
    };
    let result = await service.login(user);
    if (result){
        console.log("Login Successfuly")
    }
    else{
        throw new Error("Login failed")
    }
}

}
let service = new LoginService();
service.runLoginTest().catch((error) =>{
    console.log(error.message)
})