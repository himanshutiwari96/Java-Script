// two type of memory 
// 1. Stack (all primitive type database come in stack memory)
// 2. Heap (all non primitive type database come in heap memory)

// Stack
let myYoutubeName = "HimanshuYT"
let anathorName = myYoutubeName
anathorName = "HtYT"
console.log(myYoutubeName) // isme abhi bhi HimanshuYT hi mill raha hai
console.log(anathorName) // isme HtYT mill raha hai kyuki stack memory mai direct data nahi jata data ki image jati hai phir wo usse print karta hai toh usme abhi bhi HimanshuYT hi hai 


//Heap
// curly bracket means object
let userOne = {
    Email : "Himanshu@gmail.com",
    UPI : "Himanshu@ybl"
}
let userTwo = userOne
userTwo.Email = "HT@google.com" // inme .email ya .upi means . lagake use kaar sakte hai

console.log(userOne.Email);
console.log(userTwo.Email);
// isme dono mai HT@google.com hi aa raha hai kyuki ye direct data leti hai toh change karne pe change dono mai show hua 