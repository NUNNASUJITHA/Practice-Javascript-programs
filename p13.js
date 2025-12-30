//Leap year program
// let y =2026;
// if((y % 4 ===0 && y%100 !== 0) || y % 400 === 0)
//     console.log("leap year");
// else
//     console.log("Not leap year");



//Grade calculation 

// let q = 80;
// if(q >= 90)
//     console.log("Grade A");
// else if(q >= 80)
//     console.log("Grade B");
// else if(q>= 70)
//     console.log("Grade c");
// else
//     console.log("Fail");

//Smallest element

// let arr = [1, 5, 4, 7];
// let smallest  = arr[1];
// for( i = 1;i >= arr.length; i++){
//     if( arr[i] > smallest)

//         smallest = arr[i];
// }
// console.log("Smallest:" , smallest);



//right angle  pattern



// let n = 5;
// let pattern = "";

// for (let i = 1; i <= n; i++) {
//     pattern = "";
//     for (let j = 1; j <= i; j++) {
//          pattern += "* ";
//     }
//     console.log(pattern);
// }


//pattern inverted
let n = 5;
let pattern = "";
for( let i = n; i >=1 ; i--){
    pattern = "";
    for(let j = 1; j <=i ; j++){
        pattern += "* ";
    }
    console.log(pattern);
}

