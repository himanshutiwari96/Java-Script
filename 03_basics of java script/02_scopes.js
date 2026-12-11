let a = 10
const b = 20 
var c = 30

// this {} curly bracket use hua means it is called scopes its not function
if (true) { 
    let a = 40 
    const b = 50
    var c = 60
    console.log("inner: ", a); // ye use karne se block scope ki value hi print hogi.
} // iske andar wal iten 'Block scope' khelata hai or bahar wala 'Global scope'

console.log(a);
console.log(b); // const or let use karne se hamara global scope change nahi hoga
console.log(c); // isme var hai isliye agar hamne kahi c already use kaar rakha hai toh ye use change kar deta hai

// reason why we dont suggest to use var

// Nested Scope

// simplle remember trick = chota bacha bade bache se mang sakta hai lekin bada bache chote bache se nahi.

function one (){
    const username = "Himanshu"

    function two(){
        const website = "youtube"
        console.log(username); // two chota function hai usne bade function one se run karne ko kaha . toh ye ho jayega.
    }
    // console.log(website);  // ye error show kardega kyuki yaha bada function chote se mang raha hai
    
    two()
   
}
one()


if (true){
    const username ="Himanshu"
    if (username === "Himanshu"){
        const website = " youtube"
        console.log(username + website);
    }
    // console.log(website);  // error b/c website yaha se print nahi karwa sakte , b/c bada function chote se mang raha hai
    console.log(username); // yaha chal jayega kyuki yaha ye block scope ke andar hi hai.
}

// console.log(username);  // error b/c block scope ke andar let or const mai likhi chize global scope mai print nahi karwa sakte.


// +++++++++++++++++++ Interesting ++++++++++++++++++++++++

 function addone(num){
    return num + 1
 }
 console.log(addone(5));
 

 const addtwo = function(num){
    return num+ 2
 }
console.log(addtwo(5));

// both are diffrent method to run a function but what's a diffrence betwwen them??
// write console wali term before the function in both cases

console.log(addthree(5));
 function addthree(num){
    return num + 3
 }
 // it run and give 8

console.log(addfour(5)); // show error
 const addfour = function(num){
    return num+ 4
 }
// but its not run "Show Error" mean jab function ko ek variable ki tarah define kar rahe hai us case mai hame output term code ke baad hi likhni hoti hai.