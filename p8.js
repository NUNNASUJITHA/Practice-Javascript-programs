//Faactorial 

// let a = 7;
// let fact = 1;
// for(let i = 1; i <= a; i++)
// {
//     fact *= i;

// }
// console.log("Factoial:" + fact);


//Fibonacii series
let n =10;
let a = 0 ;b = 1;

    
console.log(a);
console.log(b);
for(let i = 2; i < n; i++)
{
    let c = a + b;
    console.log(c);
    a = b;
    b = c;

}