// reverse of a number

// let n =123;
// let rev =0;
// while(n>0)
// {
//     rev = rev * 10 + (n % 10);
//     n = Math.floor(n /10);
// }
// console.log(rev);

//palindrome

// let n= 1445;
// let temp = n;
// let rev = 0;

// while(n> 0)
// {
//     rev = rev * 10 + (n % 10);
//     n = Math.floor(n/10);

// }
// console.log(temp === rev? "palindrome" : "not palindrome");


//amstrong
// let n = 1236677;
// let temp = n;
// let sum =0;
// while(n >0)
// {
//     let d = n %10;
//     sum += d * d *d;
//     n = Math.floor(n/10);

// }
// console.log(sum===temp? "Amstrong" : "Not Amstrong");


//sum of digits of number
let n =146;
let sum=0;
while(n>0)
{
    sum += n %10;
    n = Math.floor(n/10);

}
console.log(sum)
