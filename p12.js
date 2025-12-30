// print 1 to N
// let  n = 100;
// for(let i = 2; i <= n; i++)
//     console.log(i);

//print even number between 1 to 100

// for(let i =1;i<=100;i++){
//     if(i%2===0)
//         console.log(i);
// }

//print odd numbers using while loop
// let i =1;
// while(i<=100)
// {
//     if(i%2 !==0)
//         console.log(i);
//     i++;
// }

// for(let i=1;i<=100;i++){
//     if(i%2 !== 0)
//         console.log(i);
// }


//calculator using switch case

// let a =14, b=10;
// let operator = '+';
// switch(operator){
//     case '+':
//         console.log(a+b);
//         break;
    
//     case '-':
//         console.log(a-b);
//         break;
//     case '*':
//         console.log(a*b);
//         break;
//     case '/':
//         console.log(a/b);
//         break;
//     default:
//         console.log("Invalid operator")
// }


//menu driven program using switch

let a = 20,b = 40;
let menu  =1;
switch(menu){
    case 1:
        console.log("Addition :",  a + b);
        break;
    case 2:
        console.log("Subtraction: ", a - b);
        break;
    case 3:

        console.log("Multiplication: ", a * b);
        break;
    case 4:
        console.log("Division: ", a/ b);
    
    default:
        console.log("Invalid menu");       
}
