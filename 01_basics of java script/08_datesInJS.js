let myDate = new Date()
console.log(myDate);
console.log(myDate.toString());
console.log(myDate.toDateString());
console.log(myDate.toLocaleString());
console.log(myDate.toLocaleDateString());
console.log(myDate.toJSON()); // they all give date or time with diffrent ways
console.log(typeof myDate); // type = Object

let myCreatedDate = new Date(2023, 0, 23) // isme month zero(0) se chalu hote hai 
let myCreatedDateWithTime = new Date(2023, 0, 23, 5, 3) // isme month zero(0) se chalu hote hai . same baad mai 5,3 means time likha hai 5:03
let myCreatedDateToString = new Date("2023-01-14") // year/mm/dd, inme string mai month 1 se hi chalu hote hai
let myAnathorCreatedDate = new Date("01-14-2023") // mm/dd/year , indian date standard
console.log([myCreatedDate.toLocaleString(), myCreatedDateWithTime.toLocaleString(), myCreatedDateToString.toLocaleString(), myAnathorCreatedDate.toLocaleString()])


let myTimeStamp = Date.now()
console.log(myTimeStamp); // show time in mili second from 1 jan 1970
console.log(myCreatedDate.getTime());

// for convert in second divide by 1000 and for not get no. in decimal use property Math.floor
console.log(Math.floor(Date.now()/1000));


let newDate = new Date()
console.log(newDate);
console.log(newDate.getMonth());// kyuki isme month zero se start hote hai toh 7 show hoga august month mai
console.log(newDate.getMonth() + 1); // observer ko confusion na ho isliye +1 kaar dete hai
console.log(newDate.getDay());// monday ko 1 mante hai 

console.log(`${newDate.getDay()} and the time is`);

// tolocaleString is very important property. you set diffrent property for it
console.log(newDate.toLocaleString('default', {
    weekday: "short",
})) 
console.log(newDate.toLocaleString('default', {
    weekday: "long",
})) 
console.log(newDate.toLocaleString('default', {
    weekday: "narrow",
})) 
console.log(newDate.toLocaleString('default', {
    dateStyle:"full"
})) // click ctrl + spacebar and get diffrent property suggestions, try all diffrent property