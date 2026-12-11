const tinderUser = new Object() // singleton object
const tinderUser1 = {} // non singleton object

tinderUser.id = "123abc"
tinderUser.name = "Sammy"
tinderUser.isLoggedIn = false

console.log(tinderUser);
console.log(tinderUser1);
// both have diffrent method to define object both are same just one is singleton and other one is non singleton object


const regularUser = {
    email : "himanshu@gmail.com",
    fullname : {
        username : {
            firstname : "Himanshu",
            lastname : "Tiwari"
        }
    }
}

console.log(regularUser.fullname);
console.log(regularUser.fullname.username);
console.log(regularUser.fullname.username.firstname);

const obj1 = {1:"a", 2:"b"}
const obj2 = {3:"a", 4:"b"}

// const obj3 = {obj1 , obj2} // aise karne mai obj1 and obj2 alag alag aayenge
// const obj3 = Object.assign({}, obj1, obj2) // correct but not used 

const obj3 = {...obj1, ...obj2} // best and most used method
console.log(obj3);

// ArrayObject
const Users = [
    {
        id: 1,
        email: "h@gmail.com"
    },
    {
        id: 2,
        email: "ht@gmail.com"
    },
    {
        id: 3,
        email: "hh@gmail.com"
    }
]
 
console.log(Users[1].email); // 1 likhne se hame 2nd wala object mila b/c numbering 0 se start hui

// niche ki tinno property Object. wali use karke haam sabko array mai convert kaar pa rahe hai , means above object ke parts ab array mai aa gaye
console.log(Object.keys(tinderUser)); // come all keys inside array
console.log(Object.values(tinderUser)); // come all values inside array
console.log(Object.entries(tinderUser)); //keys and values dono ko ek array mai karke unko bhi ek array mai kaar dega


console.log(tinderUser.hasOwnProperty('isLoggedin')); // use .hasOwnProperty for check this key or values present in it or not


// Object destructuring
const course = {
    coursename: "ht java script",
    price: "999",
    courseInstructor: "Himanshu"
}

// console.log(course.courseInstructor); // sahi hai but if hamme ye 10 baar karna ho toh baar baar iski jagah destructuring kar sakte hai

const {courseInstructor : Instructor} = course
// {} use mean destructuring curly bracket ke andar likha kya print karwana hai , equal to ke aage likha kaha se karwana hai, and : use karke jo likhoge wo use karne se same courseInstructor wala kaam hoga ek tarike se usko short name de diya

console.log(Instructor); // same print hoga 



// JSON API

// {
//     "name": "hitesh",
//     "coursename": "js in hindi",
//     "price": "free"
// }

// look similar as object but object ka name hota hai isme sidha cvrly bracket aa gaye,
// isme both keys and values "" ke andar likhi jati hai

// API also come like array phir array ke andar alag alag object honge

// [
//     {},
//     {},
//     {}
// ]

// Both are JSON API isse jyada baad mai dekhenge

