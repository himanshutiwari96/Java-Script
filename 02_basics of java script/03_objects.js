//singleton
// object.create // also a method to create object

// object literals 

const mySym = Symbol("key1")

const JsUser = {
    name : "Himanshu",
    "full name" : "Himanshu Tiwari",
    age : 18,
    location : "Kharagpur",
    email : "himanshu@google.com",
    isLoggedIn : false,
    lastLoginDays : ["Monday", "Saturday"],
    [mySym] : "mykey1", // in this key of mySym is typeof Symbol // if mysim normal likhe tojh key of mySym is typeof String
}

//name : "Himanshu" // isme : ke left wali chiz key khelati hai , or right wali value khelati hai

console.log(JsUser.email); // FOR OBJECT ham . use karke chiz print karwa sakte hai
console.log(JsUser["email"]);
// both above use to run object but in  some case . (dot) method not work. we have to use box method

console.log(JsUser["full name"]); // in this case . method dosent work

console.log(JsUser[mySym]);// correct way
console.log(JsUser.mySym); // in this it show undefined


JsUser.email = "himanshu@chatgpt.com"
// Object.freeze(JsUser)  
// ab iske niche koi bhi change karenge toh wo change nahi hoga 
JsUser.email = "himanshu@microsoft.com"
console.log(JsUser); // isme mail freeze ke niche wali change nahi hui hogi

JsUser.greeting = function(){
    console.log("Hello JS User"); 
} // method to use function

JsUser.greetingTwo = function(){
    console.log(`Hello JS User ${this.name}`); 
} // best method to use function use backtik and use ${this.}

console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());