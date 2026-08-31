function waitForApiResponse():Promise<string> {

  return new Promise<string>((resolve, reject) => {
    setTimeout(() => {
        resolve("API Response received")

    }, 2000)
    
})
}

waitForApiResponse().then((response) =>{
 
    console.log(response)
    
});
console.log("Waiting for API...");