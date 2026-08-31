enum TestStatus{
    Passed,
    Failed,
    Skipped
}


let testCase1= {
   
    testName: "Test Case1",
    status: TestStatus.Passed

}

let testCase2= {
   
    testName: "Test Case2",
    status: TestStatus.Failed

}

let testCase3= {
   
    testName: "Test Case3",
    status: TestStatus.Skipped

}

let testResults =[
    testCase1,
    testCase2,
    testCase3
]

for(let test of testResults){
 console.log("Test Name:", test.testName, "Status:", test.status)
}