// format of switch

// switch (key) {
//     case value:
        
//         break;

//     default:
//         break;
// }

// key mai jispe cases apply karna hai wo likho.
// agar upar no. ki jagah string likha hai toh tum bhi value string ke sath likho.
// default tab print hoga jab upar ka koi case work na ho.
// use of break?? => jaise 3rd case mai given condition match ho gayi lekin agar ham 3rd wale se break hata de toh java script switch mai uske niche ke sare code run karwa deta hai , default ke alawa.         so final print mai march and april dono aate (default print nahi hota)
// break code ko batata hai ki kaha stop hona hai.


const month = 3
switch (month) {
    case 1:
        console.log("January");
        break;
    case 2:
        console.log("February");
        break;
    case 3:
        console.log("March");
        break;
    case 4:
        console.log("April");
        break;

    default:
        console.log("No month detected");  
        break;
}

// use if multiple chize check karni ho toh usme baar baar if and else na karna pade.