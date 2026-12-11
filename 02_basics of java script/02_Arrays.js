const marvel_heros = ["thor", "ironman", "spiderman"]
const dc_heros = ["superman", "flash", "batman"]
// marvel_heros.push(dc_heros) 
// expect-ki dono heros combine hoke aa jayenge.

console.log(marvel_heros); // but dc_heros completly as a array hi aa gaya means final answe mai total 4 element hai na ki 6 complete dc_heros 1 element  ki tarah behave karne laga


// console.log(marvel_heros[3]); 
// complete dc_heros aayenge kyuki wo ek element ki tarah behave kaar rahe hai

// console.log(marvel_heros[3][2]);
// aise karne pe ab haam dc_heros ke andar konsa element chahiye wo select kar rahe hai

const all_heros = marvel_heros.concat(dc_heros)
console.log(all_heros);


const all_new_heros = [...marvel_heros, ...dc_heros] // by using this you add many arrays  // best method (most used method)
console.log(all_new_heros);


const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7,, [4, 5]]]
const real_another_array = another_array.flat(Infinity) // use .flat taki saare array ke andar wale array hata sake , kaha tak hatana hai wo bracket mai likhna hai , for Infinity use I not i.
console.log(real_another_array);


console.log(Array.isArray("Himanshu")); // check its array or not , its not so its show false
console.log(Array.from("Himanshu")); // .from use karne se wo apne aap sabko array mai convert kar dega
console.log(Array.from({name : "Himanshu"})); // jisko apne aap convert nahi kar payega jaise isse toh blank bracket de dega aise=[]

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3)); //.of use karne se wo un sabko ek sath likhke sabko array ke andar le aayega.

