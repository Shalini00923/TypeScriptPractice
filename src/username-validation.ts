let testData: string[]= [
"admin", 
"qa_engineer" , 
"",
"test.user",
 "user123"
];

let validCount:number =0
let invalidCount: number=0
for(let username of testData){
    if ((username.length!==0) && (username.length>=5)){
        
          validCount++;
          console.log(username + "- Valid User")
    }
  

    else{
        
     
        console.log(username+ " - Invalid user")
           invalidCount++;
    }
}

console.log("Valid usernames are: " + validCount);
console.log("Invalid usernames are: " + invalidCount);