"use strict"; // treat all JS code as new version

// Ques.>  Java script is dynamically type language or  symmetrical language ???
// Ans.> dynamically = No need to tell type of variable
//       symmetrical(more safe) = need to tell type of variable 
// Java Script is dynamically type language they automatically understand it is no. or it is string
// alert(3+3) we are using nodejs, not browser

console.log(3+3) // code readability should be high
console.log("Himanshu")

let name = "Himanshu" // String data type
let age = 18 // number data type
let isLoggedIn = false // boolean data type
// let state; // undefined
let state = null // null


// number => range hoti hai til 2 ki power 53      
// Bigint => for very large no. 
// String => write in both "" and '' but preffer "" 
// Boolean => true/false

// Null => stand alone value
// Undefined =>
// Symbol => for uniqueness
// (above all 7 are premitive data type)

const bigNumber = 36466756736563n  // large no. treat as bigint otherwise write n at end for make bigint datatype
console.log(typeof bigNumber); // type = bigint

const Id = Symbol("123")
const anotherId = Symbol("123")
console.log(Id == anotherId); // it show false  // == use for equal to
// in Symbol after having a same no. we treat it like diffrent 
// if you write any datatype always write its first leter in capital if you don't write it show error



console.log(typeof "Himanshu")  // type = string
console.log(typeof 18)  // type = number
console.log(typeof null)  // type = object
console.log(typeof undefined)  // type = undefined
console.log(typeof false)  // type = boolean

// console.log(typeof ("himanshu")) // anathor way to write

// basically there are mainly two type of data type. one is premitive and second is not premitive(or reference type).
// the diffrence between is in basis of how they store in memory and how you access this data type

// reference(non premitive data type) 
// Array , Objects , Functions 
// type of all three are shown as object but in function it called object function
const Heros = ["shaktiman", "nagraj"]; // (Array) write in square box
let myObj = {
    name:"Himanshu",
    age:18
}  //(Objects) write is currly brackets
const myFunctions = function(){
    console.log("Hello World")
}
myFunctions();
console.log(typeof myFunctions) // its type show function but it tell object function or function object
console.log(typeof Heros) // type = object
console.log(typeof myObj) // type = object