//type
type SuccessResult = {
 success: true;
 message: string;
resultID?: string
}

type FailedResult = {
 success: false;
 errorMessage: string;
resultID?: string
}

//uniion type
type ApiResult = SuccessResult|FailedResult;

let successResult: ApiResult = {
    success: true,
    message: "API Successfully"
  
}

let failedResult: ApiResult ={
    success:  false,
    errorMessage: "Login Failed"
}

console.log(successResult.success, successResult.message);
console.log(failedResult.success, failedResult.errorMessage);