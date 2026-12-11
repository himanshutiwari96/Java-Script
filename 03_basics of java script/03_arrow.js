const user = {
    username: "himanshu",
    price: 999,

    welcomeMessage: function() {
        console.log(`${this.username} , Welcome to website`); 
        console.log(this); // now this complete context dega ki phele ye tha bad mai tiwari mai change ho gaya.
        
    }
} // jab bhi ham current context ka use karte hai toh this ka use karte hai. this is use for current context, isme pura user wala section current contex hai.
user.welcomeMessage()

user.username = "tiwari"
user.welcomeMessage()

console.log(this); // but yaha this empty parenthisis print kar rah hai?, b/c now there is no context in global scope

// but agar ham console.log(this); ko browser pe globel pe likhe(inspect karke) toh waha window aata hai na ki empty parenthisis. b/c browser mai window hi context hai.

function chai(){
    let username = "himanshu"
    console.log(this.username);   
}
chai() // show undefined means this aise function mai use nahi hota.

const chai1 = function (){
    let username = "himanshu"
    console.log(this.username);   
}
chai() // same ye bhi undefined show karega

// Arrow function represent by () => {}
const chai2 = () => {
    let username = "himanshu"
    console.log(this);   
}
chai() // undefined means this arrow function mai kam nahi karta hai.



// const addTwo = (num1,  num2) => {
//     return num1 + num2
// }  

// const addTwo = (num1,  num2) =>  num1 + num2
const addTwo = (num1,  num2) =>  ( num1 + num2 )

// above all 3 work same
// curky parenthisi {} mai hame return likhna padega but normal parenthisis() mai hame return likhne ki koi jarurat nahi hai.
console.log(addTwo(3, 4));