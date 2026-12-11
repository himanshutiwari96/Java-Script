const accountId =  555454
let accountEmail = "himanshu@google.com"
var accountPassword   = "123456"
accountCity = "delhi"
let accountState

//accountId = 234 not allowed because it written in const
accountEmail = "ht@gmail.com"
accountPassword = "212121"
accountCity = "banglore"


/*prefer not to use var because of issue in block scope  and functional scope*/


// console.log(accountId);
// console.log(accountEmail);
console.table([accountId,accountEmail,accountPassword,accountCity,accountState])
