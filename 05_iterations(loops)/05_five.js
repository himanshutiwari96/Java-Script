//for each loop

const coding = ["js", "ruby", "java", "python", "cpp"]

// write same as a function just we dont write name of function in it. b/c it is callback function.
coding.forEach( function (val){
     console.log(val);
} )

// use arrow function
// same isme bhi arrow function jaise likhenge khali name hata denge
coding.forEach( (item) => {
     console.log(item);
} )

// if hamne function phele hi define kaar liya hai toh for each mai direct refrence de do.
function printMe(item){
    console.log(item);
}

coding.forEach(printMe)
 
// below written all 3 thing we can access from forEach loop.
coding.forEach( (items, index, arr) => {
    console.log(items, index, arr); 
})

// object inside array
const myCoding = [
    {
        languageName: "javascript",
        languageFileName: "js"
    },
    {
        languageName: "java",
        languageFileName: "java"
    },
    {
        languageName: "python",
        languageFileName: "py"
    }
]

myCoding.forEach( (item) => {
    console.log(item.languageName);
})