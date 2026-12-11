// const coding = ["js", "ruby", "java", "python", "cpp"]

// const values = coding.forEach( (item) => {
//     //console.log(item);
//     return item
// } )

// console.log(values);

// means for each loop se ham kisi array ko variable ki tarah store nahi kaar sakte na hi usse print karwa sakte hai.

// filter loop 

const myNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// const newNums = myNums.filter( (num) => num > 4)
const newNums = myNums.filter( (num) => {
    return num > 4
}) // if condition direct likhi toh thik hai lekin agar scope mai likh rahe ho toh return word us ekarna padega.
console.log(newNums);

// by using foreach agar ye hi karna hai toh ?.
const newNums1 = []
myNums.forEach( (num) => {
    if(num > 4) {
      newNums1.push(num)       
    }
})
console.log(newNums1);

const books = [
    { title: 'Book One', genre: 'Fiction', publish: 1981, edition: 2004 },
    { title: 'Book Two', genre: 'Non-Fiction', publish: 1992, edition: 2008 },
    { title: 'Book Three', genre: 'History', publish: 1999, edition: 2007 },
    { title: 'Book Four', genre: 'Non-Fiction', publish: 1989, edition: 2010 },
    { title: 'Book Five', genre: 'Science', publish: 2009, edition: 2014 },
    { title: 'Book Six', genre: 'Fiction', publish: 1987, edition: 2010 },
    { title: 'Book Seven', genre: 'History', publish: 1986, edition: 1996 },
    { title: 'Book Eight', genre: 'Science', publish: 2011, edition: 2016 },
    { title: 'Book Nine', genre: 'Non-Fiction', publish: 1981, edition: 1989 },
  ];

  let userBooks = books.filter( (bk) => bk.genre === "History")
  userBooks = books.filter( (bk) => {
    return bk.publish >= 1995 && bk.genre === "History"
  }) // upar wala userbook let mai likha hai toh niche usse change kaar sakte hai.

  console.log(userBooks);
  