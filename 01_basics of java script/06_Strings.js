const Name = "Himanshu " // use "" and '' both have same use in java Script
const repoCount = 50

console.log(Name + repoCount + " Value");  // outdated old way to write not best way

console.log(` Hello my name is ${Name}and my repoCount is ${repoCount}`)// use this method  
// (Modern Method) Called String Intupulation
// use backtick (``) and write inside it any thing and  by using ${} write inside currly bracket

const gameName = new String ("bgmi") // diffrent way to define String
console.log(gameName)
console.log(typeof gameName) // iska type object aata hai
// upar ka gameName wala pura part inspect mai console mai jakar likho waha pe apne aap sare prototype property aa jayenge
// if we check key value pair so there are four key value pair numering start from 0 so there are 0,1,2,3
// 0:"b"
// 1:"g"
// 2:"m"
// 3:"i"
// lenth: 4
console.log(gameName[0]);// it give 0th no key value
console.log(gameName[3]);// it give 3rd no key value

// console.log(gameName.__proto__);

console.log(gameName.length); // we direct axis all prototype feature by just after write it with .
console.log(gameName.toUpperCase()); //all leter come in uppercase
console.log(gameName.charAt(2))// used for find in which place which alphabet present if we write 2 means it actually give us 3rd letter because here counting start from zero
console.log(gameName.indexOf("m")) // used to find in which place that alphabet is present, their alphabet write in ""

const newString = gameName.substring(0,3)// (0,3) starting wala bata raha hai kis no. se chalu karna hai or baad wala ki kaha khattam karna hai lekin wo last wala count nahi karta hai
console.log(newString);

const anathorString = gameName.slice(-3,3) // isme haam value negative se bhi cgalu karwa sakte hai. -ve(-3) mai wo piche se 3rd word print karwayega
console.log(anathorString);


const newStringOne = "    Himanshu Tiwari   "  // sometime user bhot space de dete hai toh haam nahi chahte ki haam un space ko store kare , iske liye haam trim ka use karte hai taki wo space haam count na kare.
console.log(newStringOne);
console.log(newStringOne.trim());// hampe trimStart and trimEnd ka bhi option hota hai jisme wo extra space khali start and end ka nahi save hota


const url = "https://himanshu.com/himanshu%20tiwari"
console.log(url.replace("%20",'__'))// isme bracket mai starting mai jo likha uska matlab ye hai haame usse replace karna hai or jo baad mai likha usse replace karna hai.
console.log(url.includes('himanshu'));// isse haam check kaar sakte hai ki ye chiz uss url mai present hai ki nahi hai


const paragraph = "this is best thing i buy"
console.log(paragraph.split(' ')) // isme ham ('') bracket mai column ke andar jo likhte ke hai uske basis pe ye distribute ho jate hai jaise isme hamne space ke basis pe distribute kara hai
console.log(paragraph.split('i')) 


// inspect mai console mai jake code likhne paar jitne prototype aaye ek baar un sab ki basic knowledge lo , mdn se 
