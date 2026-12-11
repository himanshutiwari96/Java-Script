// () called parenthesis

function SayMyName (){
    console.log("H");
    console.log("E");
    console.log("R");
    console.log("O");
}

// SayMyName is Reference
// SayMyName() is execution
SayMyName()

function addTwoNumbers(number1, number2){
    console.log(number1 + number2);
}
 addTwoNumbers(3,4) // after print 7 comes
 addTwoNumbers(3,"4") // after print 34 comes b/c 4 is string
 addTwoNumbers(3,"a") // after print 3a comes
 addTwoNumbers(3,null) // after print 3 comes

 // jo upar bracket() mai likhe wo parametrs khelate hai or jo execution ke time likhe wo arggumets khelate hai

 // we also define it in variables
 const result =  addTwoNumbers(3,4)
 console.log("Result:", result); // abhi result undefined show karega

 
 function addTwoNumbers2(number1, number2){
    // let result = number1 + number2
    // return result // ek baar return result likh diya toh uske niche ab function mai kuch bhi likho wo print nahi hoga 
    return number1 + number2 // BEST direct hi aise likh do
}
const result2 =  addTwoNumbers2(3,4)
 console.log("Result:", result2); // ab result sahi show hoga
 

 function loginUserMessage (username){
    if(!username){ 
        console.log("please enter a username") // abhi bhi niche wala code use ho raha hai so use return
        return // ab agar username undefined hua (matlab agar parameter true hua) toh ye code use hoga warna niche wala, if property mai undefined toh false mante hai.
    }
    // ! use for change true ka false and vice versa , so we also use !username in place of username === undefined 
    return `${username} just logged in`
 } // (username = "sam") ye bhi use kaar sakte hai  isse ab agar hamne niche koi bhi arguments nahi diya toh bhi sam toh aa hi jaayega


 console.log(loginUserMessage("Himanshu"));
 console.log(loginUserMessage());// undefined just logged in show hoga lekin abhi hamne upar sam khe rakha hai toh wo hoga


 function calculateCartPrice (num1){ 
    return num1
 }

 console.log(calculateCartPrice(100, 200, 300, 400, 5000));


 function calculateCartPrice1 (val1, val2, ...num1){ 
    return num1
 } // in this case ... called rest property and when we use it in array or in object it called spread property

 console.log(calculateCartPrice1(100, 200, 300, 400, 5000)); // give array of no. so we combine all no. then by use array property we do what we want. 100 and 200 not come b/c they go in val1 and val2. 
 


 // object in function

 const user = {
    username: "Himanshu",
    price: 399
 }

 function handleObject(anyObject){
    console.log(`username is ${anyObject.username} and price is ${anyObject.price}`);
 }

 handleObject(user)
 handleObject({
    username: "Manshu",
    price: 199
 }) // we also do like this 

 // array in function

 const myNewArray = [200, 400, 600, 800]

 function printSecondValue(getArray){
    return getArray[1] // numbering zero se start 
 }
 console.log(printSecondValue(myNewArray));
 console.log(printSecondValue([100, 200, 300, 400]));// also do like this
 
 
 