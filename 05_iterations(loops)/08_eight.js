// reduce loop (most used in shooping card jaha hame lagatar price add karna hai)

const myNums = [1, 2, 3, 4]

// const myTotal = myNums.reduce( (accumulator, currentvalue) => {accumulator + currentvalue
// }, initial value)

// starting mai accumulator ki value initial value ke barabar hogi yani 0 and current value 1 , phir current value 2 ho jayegi tab accumulator ki value first time ka sum hoga (0 + 1) yani 1, then currentvalue 3 ke liye accumulator(2 + 1) yani 3 ho jayega and so on chalta rahega
// starting mai accumulator = initial value.
// phir aage accumulator = accumulator(just last case wala) + current value(last case ki).

const myTotal = myNums.reduce( function (accumulator, currentvalue){
    console.log(`acc: ${accumulator} and currval: ${currentvalue}`);
    return accumulator + currentvalue
},0) 

// const myTotal = myNums.reduce( (acc, curr) => acc + curr , 0)

console.log(myTotal); // ye end mai sabka sum karke 10 dega.

// we have to add all prices
const shoppingCart = [
    {
        itemName: "js course",
        price: 2999
    },
    {
        itemName: "py course",
        price: 999
    },
    {
        itemName: "mobile dev course",
        price: 5999
    },
    {
        itemName: "data science course",
        price: 12999
    },
]

const priceToPay = shoppingCart.reduce( (acc, item) => acc + item.price, 0)

console.log(priceToPay);
// yaha hamne direct item.pay likh diya waise perfection ke liye phele check karenge ki sare price number mai hi hai na kahi koi string toh nahi hai