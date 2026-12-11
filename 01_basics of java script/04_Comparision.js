// when comparison is between same datatype
console.log(2>1); 
console.log(2>=1);
console.log(2<1);
console.log(2==1); // 2 is equal(==) to 1
console.log(2!=1); // 2 is not equal(!=) to 1
// we know answer come in boolean (true/false)


// when comparison is between Diffrent datatype
console.log("2" > 1);
console.log("02" > 1);


console.log(null > 0);
console.log(null == 0); // isme or upar wale mai false
console.log(null >= 0); // isme true diya 
// sometime it consider as null sometime as 0.

console.log(undefined > 0);
console.log(undefined == 0);
console.log(undefined < 0);
console.log(undefined >= 0);

// === use for strict check (also check datatype)

console.log("2" === 2); // always give false because string is not equal to a number

// always prefered to compare same data type for easy and good looking code
