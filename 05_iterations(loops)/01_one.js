// for loop

// for (let index = 0; index < array.length; index++) {
//     const element = array[index];
    
// }

// for (let index = 0; index < 10; index++) {
//     const element = index;
//     console.log(element);   
// } // it print only from 0 to 9 b/c at 10 it not satisfy the condition

for (let i = 0; i < 10; i++) {
    const element = i;
    if (element == 5){
        console.log("5 is best number"); 
    }
    console.log(element);   
} 
// console.log(element); // we know it show error b/c for loop mai hamne curly parenthisis use kiye matlab wo block scope type ho gaya toh usko print karane ke liye ussi ke andar likhna padega, global scope mai wo kaam nahi karega.  

for (let i = 1; i <= 10; i++) {
    const element = i;
    console.log(`outer loop is ${i}`);
    for (let j = 1; j <= 10; j++) {
        const element = j;
        // console.log(`inner loop value ${j} and outer loop ${i}`);
        console.log( i + "*" + j + " = " + i*j); // it print table fro 1 to 10   
    }    
}

let myarray = ["flash", "batman", "superman"]
console.log(myarray.length);
for (let index = 0; index < myarray.length; index++) {
    const element = myarray[index];
    console.log(element);  
} // yaha ham index <= myarray.length ye nahi use karenge kyuki array ki length 3 hai but usme counting 0 se start hoti hai means array mai abhi 0,1,2 ye hai khali.
// array mai khali less than or more than use hoga less than/ more than with equal to mai ek undefined aa jayega.

// break and continue

for (let index = 1; index <= 20; index++) {
    if(index == 5){
        console.log("Detected 5");      
    }
    console.log(`value of i is ${index}`); 
}
// print value of index from 1 to 20 but befor 5 it print detected 5 then print value of i is 5.

for (let index = 1; index <= 20; index++) {
    if(index == 5){
        console.log("Detected 5");  
        break    
    }
    console.log(`value of i is ${index}`); 
}
// we break it at 5 so it normally print till it get 5 and as it get 5 it print detected 5 and stop at that possition further code not run

for (let index = 1; index <= 20; index++) {
    if(index == 5){
        console.log("Detected 5");      
        continue
    }
    console.log(`value of i is ${index}`); 
}
// print value of index from 1 to 20 but at 5 it print detected 5 . but for 5 it not write value of i is 5 , but we see in first where we not write continue it done same work but it also write value of  i is 5