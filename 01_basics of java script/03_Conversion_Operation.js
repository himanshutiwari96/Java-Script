// Conversion use in case some time you got String but you have to convert it in Number,Boolean,object etc thing also vise versa so at that case you use conversion


let score = "Himanshu"
console.log(typeof score);

let valueInNumber =Number(score) //change type from string to Number
console.log(typeof valueInNumber);
console.log(valueInNumber) // type is Number but its actualy not a no. so it show NaN

// "33" =>  33
// "33abc" => NaN (not an number)
// True => 1 ; false => 0

let isLoggedIn = "Himanshu"

let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(booleanIsLoggedIn)

// 1 => true ; 0 => false
//"" => false
// "Himanshu" => true

let someNumber = 33
let stringNumber = String(someNumber)
console.log(stringNumber);
console.log(typeof stringNumber)

// ********************************************** Operations *************************************

let value = 3
let negvalue = -value
console.log(negvalue);

console.log(2+2);
console.log(2-2);
console.log(2*2);
console.log(2/2);
console.log(2**3); // 2 ki power 3
console.log(5%2); // it gives remainder after dividing first no. with second no.

let str1 = "Hello"
let str2 = " Himanshu" // starting mai gap do taki Hello Himanshu aaye na ki HelloHimanshu
let str3 = str1 + str2
console.log(str3);


console.log("1" + 2); 
console.log(1 + "2");
console.log("1" + "2"); // starting 3 mai tino mai 12 aaya na ki 3
console.log("1" + 2 + 2); // jab first wala string hai toh 122 print hua na ki 14 ya phir 5
console.log(1 + 2 + "2"); // jab last wala string tha toh phele starting wale add karke 32 print hua na ki 122
console.log(1 + "2" + 2); // 122 print hua


console.log(((3 + 4) * 5) % 3); // but this is not good method make code simple as much you can so it become more readable

console.log(true);
console.log(+true); // it print 1
console.log(+false); // it print 0
// console.log(true+);  ths not work
console.log(+""); // it print 0


let num1 , num2 , num3
num1 = num2 = num3 = 2+2  // not good method


let gameCounter = 100
// gameCounter++;
++gameCounter;  // (increment operater add 1)both work same but both are diffrent 1 is postfix and 2 is prefix but in that case they are same.
console.log(gameCounter);

// If used postfix, with operator after operand (for example, x++), the increment operator increments and returns the value before incrementing.

// If used prefix, with operator before operand (for example, ++x), the increment operator increments and returns the value after incrementing.

// ****************** explain diff. between postfix and prefix ****************

// Postfix increment
let x = 3;
const y = x++
console.log(x,y);
// output => x is 4 and y is 3
let x2 = 3n;
const y2 = x2++
console.log(x2,y2);
// output => x2 is 4n and y2 is 3n


// // prefix increment
let x3 = 3;
const y3 = ++x3
console.log(x3,y3);
// // output => x3 is 4 and y3 is 4
let x4 = 3n;
const y4 = ++x4
console.log(x4,y4);
// // output => x4 is 4n and y4 is 4n 