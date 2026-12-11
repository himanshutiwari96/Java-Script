// for of loop (more use for array)
// ["","",""]  string inside array
// [{},{},{}]  object inside array

// for (const element of object) {
    
// } 
// isme ye object wo hai jispe loop lagana hai , ye object function nahi hai.
// for of tum object , array, string kahi bhi use kaar sakte ho

let arr = [1, 2, 3, 4, 5]
for (const num of arr) {
    console.log(num);  
}
// for of mai bakiyo ki tarah num++ ya ye nahi batana padta ki function kaha tak print ho

let greetings = "hello world!"
for (const greet of greetings) {
    console.log(`each char is ${greet}`);
}// hello world! se sabko alag kaar dega alphabate ke sath.

// maps
// ek object print karta hai jisme ye order yaad rakhta hai and repitition ko rokta hai

const map = new Map()
map.set("IN", "India")
map.set("USA", "united states of america")
map.set("Fr", "France")
map.set("IN", "India") // but yaha india ek hi baar print hoga.

console.log(map);

for (const key of map) {
    console.log(key);   
} // isme isne sabko array mai de diya.

for (const [key, value] of map) {
    console.log(key, ":-", value);   
} // isme hamne phele [] lagake usse aaray se nikala phir key or value ko alsg kara.

// is this work on object??

// const myobject = {
//     "game1" : "NFS",
//     "game2" : "spiderman"
// }
// for (const [key, value] of myobject) {
//     console.log(key, ":-", value);
// } 
// now this show error for object?? there are diff method for objects , study in new file