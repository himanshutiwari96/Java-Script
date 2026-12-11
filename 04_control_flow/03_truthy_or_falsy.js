// abhi tak sab kam ham tabhi work kaar rahe the agar written condition true ho ya false.
// but there are some words or some values jisse haam true ya false jaise hi treat/assume karte hai. usme hame 2==2 karke true nahi karna padega

// ******* falsy values *******
// false, 0(zero), -0, BigInt (746n(No. ke aage n hota hai)), ""(empty string), null, undefined, NaN(not an number) 
// they all are falsy values expect them all are treat as truthy values


// ******* truthy values *******
//"0", 'false', " "(string ke andar space hai(string mai kuch bhi aaya toh wo truthy value hop jayegi)), [](empty array), {}(empty object), function(){}(empty function)

const userEmail = []
if(userEmail){
    console.log("got user email");
} else {
    console.log("don't have user email");
} // get got user email b/c empty array treat as true

// but its not good way to check array 

if(userEmail.length===0){
    console.log("Array is empty");
} // . length propert ka use karke usse 0 ke equal check karo

// for object?

const emptyObject = {}

if(Object.keys(emptyObject).length===0){
    console.log("Object in empty");
}  // Object.keys(emptyObject) ye likhne se ab object array ki form mai aa gaya hai ab length wali property use kaar lo.

// ****** special case *********
// false == 0 (it is true)
// false == "" or '' (it is true)
// 0 == "" or '' (it is true)


// Nullish coalescing operator (??) : null, undefined
// it return its right hand side value when its left hand side operand is null or undefined and otherwise returns the left hand side operand. 
let val1;
val1 = 5 ?? 10
console.log(val1);
let val2;
val2 = null ?? 10
console.log(val2);
let val3;
val3 = undefined ?? 15
console.log(val3);

let val4;
val4 = null ?? 10 ?? 15
console.log(val4);

// Terniary operator   // use for same work as if operator but by direct writting

//condition ? true : false
// direct write condition then write what print if it true then write what print if it is false.

const iceTeaPrice = 100
iceTeaPrice <= 80 ? console.log("less than 80") : console.log("more than 80")
// true statment ke end mai ; mat lagana warna error aa jayega


// ********** general short cuts
// if file mai bhot word ek sath change karne hai then kisi ek pe jao or ctrl+d utni baar dabao, phior sab sath mai edit hone lagenge
// if same line ko wahi nichge paste karna hai bina copy kiye toh shift+alt+down arrow pe click karo