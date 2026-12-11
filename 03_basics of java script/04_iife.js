// IMMEDIATELY INVOKED FUNCTION EXPRESSIONS (IIFE)

// function chai(){
//     console.log(`Data Base connected`);   
// }
// chai()

(function chai(){
    // named iife b/c isme iska name diya hai
    console.log(`Data Base connected`);   
})();
//***** IMPORTANT***** use ; jsut after complete of iife b/c if you not use it your nest iife you write never run it always show error. ye invoke ko batata hai ki kha rukna hai.

 // same print as above 
// isme do parenthisi hai ()(). first wale mai function ki defination likengem and second wala foe execution

// we use iife for execution of function immediately.
// iife used as a protector from global pollution (any variable or declare present in global scope).

( () => {
    // simple iife b/c this is iife without any name(we dont define any name like we define in fumction).
    console.log(`Data Base 2 connected`);   
} )(); // iife also use in arrow function.

// how pass parameter in iife?
( (name) => {
    console.log(`Data Base 3 connected ${name}`);   
} )("himanshu");

// how we can write two iife in same file ?
// sol => by using ;