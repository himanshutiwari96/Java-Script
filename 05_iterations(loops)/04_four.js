// for in loop
// ye normally key print karta hai khali

const myObject = {
    js: 'javascript',
    cpp: 'C++',
    rb: "ruby",
    swift: "swift by apple"
}

for (const key in myObject) {
  console.log(key);
}// only print key values

for (const key in myObject) {
  console.log(myObject[key]);
}// now it print values

for (const key in myObject) {
  console.log(`${key} is shortcut for ${myObject[key]}`);
}

// for array
const programming = ["js", "rb", "py", "java", "cpp"]

for (const key in programming) {
    console.log(key);
}// isme bhi khali array ki key print kari , array mai key no. hote hai which start from 0(zero)

for (const key in programming) {
    console.log(programming[key]);
}

// const map = new Map()
// map.set('IN', "India")
// map.set('USA', "United States of America")
// map.set('Fr', "France")
// map.set('IN', "India")

// for (const key in map) {
//     console.log(key);
// } 
// map mai ye kuch print nahi karega , it dosn't work here