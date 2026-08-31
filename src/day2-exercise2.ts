
function getLoginMessage(username: string, isSuccessful:boolean):string {
    if (isSuccessful){
        
         return "Login succesful"
    }

    else{
        return "Login failed"
    }

}

let message1 = getLoginMessage("TestUser", true)
let message2 = getLoginMessage("Admin", false)
console.log(message1)
console.log(message2)