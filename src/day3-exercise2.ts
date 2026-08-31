class TestRun{
    constructor(
        private passedTests: number,
        private failedTests: number
    )
    {

    }
    increasePassedCount(){
    this.passedTests++;
    }

    increaseFailedCount(){
    this.failedTests++;
    }

    getExecutionSummary(){
        return `Execution Summary
        Passed Tests: ${this.passedTests}, 
        Failed Tests: ${this.failedTests}`
        
    }
    
}


    let testRun = new TestRun(2,3)
    testRun.increasePassedCount()
    testRun.increaseFailedCount()
    console.log(testRun.getExecutionSummary());

//*************Part B********** */
class BasePage{
    constructor(protected pageName: string)
    {}
    logAction(){
        console.log(`Action performed on ${this.pageName}`);

    }
}
    
class DashboardPage extends BasePage{
    verifyDashboard(){
        this.logAction();
    }
    

}
let dashboard = new DashboardPage("Dashboard");
dashboard.verifyDashboard();


///******************Part C*********//

class Reporter{
 
    report(){
         console.log("Generating Report");
    }
}

class ConsoleReporter extends Reporter{

  report(){
    console.log("Generating report")
  }
}

class HtmlReporter extends Reporter{
    report(){
        console.log("Generating HTML Report")
    }

}

let reporter1 = new ConsoleReporter();
let reporter2 = new HtmlReporter();
reporter1.report()
reporter2.report()