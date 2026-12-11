const score = 400 // java script apne aap ise number samajh raha hai
console.log(score);

const balance = new Number(100.969) // isme hamne specily usse bataya hai ki ye ek number type hai
console.log(balance);

console.log(balance.toString().length);//.toString() use karne se ab wo number se string baan gaya toh ab haam usme string wali property use kaar sakte hai [length = 7 , . count hoga]
console.log(balance.toFixed(2));//Fixed F must be in capital
//.toFixed() ka kaam hota hai haam jitna no. bracket mai likhenge wo decimal ke baad utne no. dega [most common 2 ka use karte hai]

const otherNumber = 123.8966
console.log(otherNumber.toPrecision(5));
console.log(otherNumber.toPrecision(3));
console.log(otherNumber.toPrecision(2)); //isme haam jo andar likhenge wo utni value tak roundoff karke dega , agar 2 tak kaara toh wo 2 tak roundoff karke baki no. exponseial (e) mai dega

const hundreds = 1000000
console.log(hundreds.toLocaleString()); // ye use karne se wo large no. ko ache se coma(,) ka use karke show karega . isme wo american system ke hisab se coma ka use karega
console.log(hundreds.toLocaleString("en-IN")); // for use indian system writh 'en-IN' inside bracket.  '' ya "" dono use kaar sakte hai


// ****************************************** MATHS *********************************************

console.log(Math); // type = object 
console.log(Math.abs(-4)); // use absolute tag for make every no. +ve for -4=4 and 4=4.

console.log(Math.round(4.6)); // for doing round off
console.log(Math.ceil(4.2));// hamesa upper integer show karega , agar 4 se point 1 bhi upar gaya toh wo 5 print karke dega
console.log(Math.floor(4.8)); // hamesa lower integer show karega , agar 5 se point 1 bhi kaam hua toh wo 4 print karke dega

console.log(Math.min(4, 3, 6, 8)); // for finding minimum value from given value
console.log(Math.max(4, 3, 6, 8)); // for finding maximum value from given value


// most Important property random
console.log((Math.random()*10) + 1); // .random ki value hamesha 0 to 1 ke bich mai se kuch aati hai. agar hame usse 1 to 10 ke bich lana hai toh usse 10 se multiply karke final result mai +1 karna hoga taki wo hamesha 1 to 10 ke bich mai rahe. and hamesha integer unke bich mai aane ke liye use .floor property.
console.log(Math.floor(Math.random()*10) + 1); // always between 1 to 10


// formula if hame kisi ko 2 value ke bich mai fix karna hai
const min = 10
const max = 20

console.log(Math.floor(Math.random()*(max - min + 1)) + min); // Very Important Formula , Most used Property




