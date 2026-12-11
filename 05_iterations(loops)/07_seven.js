// map loop
const myNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

const newNums = myNumbers.map( (num) => num + 10)
// const newNums = myNumbers.map( (num) => { return num + 10})
console.log(newNums);

// chain // isme haam bhot sare maps sath mai ya phir map and filter sath mai use karte hai

const newNums1 = myNumbers
                .map( (num) => num * 10)
                .map( (num) => num + 1) // isme num mai first map apply hone ke baad wala result aayega yani 10, 20 .... 100
                .filter( (num) => num >= 40)
console.log(newNums1);
