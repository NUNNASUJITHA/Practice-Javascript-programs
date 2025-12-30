// count the digits in a number
// let  n = 1234578889;
// let count =0;
// while(n>0)
// {
//     count++;
//     n= Math.floor(n/10);


// }
// console.log(count);


// gcd
// let a = 15;
// let b = 18;
// while(b !== 0)
// {
//     let temp = b;
//     b = a % b;
//     a = temp;
// }
// console.log("GCD:" , a);

//LCM
//  let a = 15;
//  let b = 10;
//  let x = a;
//  let y = b;
//  while(y !== 0)
// {
//     let temp = y;
//     y = x % y;
//     x = temp;

// }

// gcd = x;
// let lcm =(a * b)/gcd;
// console.log("LCM:", lcm);

//Multiplication table

// let n =4;
// for(let i = 1; i <= 10; i++)
// {
//     console.log(n +  "x"  + i + "="  + (n * i));
// }


//power
let base = 2;
let exp = 3;
let result = 1;

for (let i = 1; i <= exp; i++) {
    result *= base;
}

console.log(result);
