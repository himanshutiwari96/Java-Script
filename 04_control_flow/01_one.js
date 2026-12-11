// control flow or logic flow both are same

//if OR else => first we write if then parenthesis() ke andar condition phir scope{} 
// it will work only if the condition written inside the parenthesis is true. for false we don't execute the inside code.

let temprature = 41
if(temprature == 45){
    console.log("is less than 50 degree  celcius");   
} else {
    console.log("is greater than 50 degree celcius");
}
// else use karne ka matlab ki ab dono mai se koi  ek run hoga agar condition true toh scope wala chal jayega agar condition false hui toh else wala chalega.
// for temprature == 45 it show else not b/c 45 is greater than 50 but b/c 45 is not ewual to written temprature 41 so condition become false 

// <, >, <=, >=, ==(equal), !=(not equal), ===(also check type (2==="2"(no its not equal))), !==(type not equal hai)

let score = 200
if(score>100){
    let power = "fly"
    console.log(`User power: ${power}`);   
}
// console.log(`User power: ${power}`); 
// it show error b/c we use scope and we know in scope ham scope ke andar wale function uske bahar run nahi karwa sakte agar wo let ya const mai likhe hai. agar ye hi power var mai likhi hoti toh ye yaha bahar bhi run kar jata.

const balance = 1000
if(balance >=500) console.log("text"), console.log("text2"); // (not use this method) in this we dont need to write curly parenthesis.
// use ; at the last code 

// how to analyze multiple condition??
const money = 1000
if(money < 500){
    console.log(`less than 500`);
} else if(money < 750){
    console.log(`less than 750`);
} else if(money < 900){
    console.log(`less than 900`);
} else {
    console.log(`less than 1200`);
}

// if we want to verify more than one condition??

// &&(use for and) = and , ||(use for or) = or

const isLoggedIn = true
const debitCard = true
const loggedInFromGoogle = false
const loggedInFromEmail = true

if(isLoggedIn && debitCard){
    console.log("Allow to buy courses");
} // it run only if all are true if a single one become false it not run the code.

if(loggedInFromEmail || loggedInFromGoogle){
    console.log("user logged in");   
} // if any one satisfy code run b/c in this we check or.

// we write it for multiple not only for two like
// if(isLoggedIn && debitCard && loggedInFromEmail)
//  if(loggedInFromEmail && debitCard || loggedInFromGoogle && isLoggedIn) it read like starting both ya end ke both dono mai se koi ek set true hona chahiye