let totalTestCases: number = 20;
let passedTestCases: number = 2;

let percentage: number = (passedTestCases/totalTestCases)*100

if(percentage>= 90){
    console.log("Excellent")
}

else if((percentage<90) && (percentage>=75)){
    console.log("Good")
}

else if((percentage<75) && (percentage>=50)){
    console.log("Needs Improvement")
}

else {
    console.log("Critical")
}