// array

const myarr = [5, 4, 3, 2, 1, 0] // you can write any data type inside the array
const myarr2 = new Array (5, 4, 3, 2, 1, 0)
// above both are method to write array
console.log(myarr);
console.log(myarr2[0]); // here what you writte inside square bracket[] means you want that possition element , in array possitions start from zero(0)


// array methods

myarr.push(9) // 9 add kara arry mai lekin end mai
myarr.pop() // Removes the last element from an array and returns it. If the array is empty, undefined is returned and the array is not modified.

myarr.unshift(9) // 9 add hua lekin starting mai add hua
myarr.shift() // Removes the first element from an array and returns it. If the array is empty, undefined is returned and the array is not modified.


console.log(myarr);
console.log(myarr.includes(9)); 
console.log(myarr.includes(5));
console.log(myarr.indexOf(3)); // (indexOf mai O uppercase mai hona chahiye) 3rd place ka element show hoga , numbering 0 se start hoti hai

const newarr = myarr.join() // use .join to convert aaray to string
console.log(myarr); // ye likhne mai abhi bhi phele jaise hi dikhayega
console.log(newarr);
console.log(typeof newarr); // type = string



// Slice and Splice

console.log("A" , myarr);

const myn1 = myarr.slice(1,3) // (1,3) means 1st position wale se start hoga and 3rd tak jayega lekin 3rd count nahi hotaq hai isme
console.log(myn1)

console.log("B" , myarr);

const myn2 = myarr.splice(1,3) // (1,3) likha toh 1st se 3rd place tak diya by counting 3rd place but its not a diffrence between slice and splice
console.log("C" , myarr); // ye run karne pe pata chala agar splice ke baad haam apna orignall array run karwaye toh wo change ho jata hai , orignal mai se 1st se 3rd tak no. remove ho jayenge

console.log(myn2);

// Splice orignall array mai change le aata hai