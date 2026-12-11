// while loop
// while (condition) {
    
// }

let index = 0
while (index <= 10) {
    console.log(`value of index is ${index}`);
    index = index + 2 // increase index by 2 in each step
}

let myarray = ['flash', 'batman', 'superman']
let val = 0

while (val < myarray.length) {
    console.log(`value is ${myarray[val]}`);
    val = val + 1
}

// do while loop

// do {
    
// } while (condition);
// isme condition baad mai check hoti hai , print line phele likh di jati hai 
// agar koi value condition se bahar ha toh usse ye ek baar run karwa deta hai

let score = 1
do {
    console.log(`score is ${score}`);
    score++
} while (score <= 10);

let score2 = 11
do {
    console.log(`score is ${score2}`);
    score2++
} while (score2 <= 10);
// last wale mai bhi score is 11 print ho jayega do while mai , b/c condition baad mai check ho rahi hai.