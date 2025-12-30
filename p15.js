//reverse of string
// let str ="Hello";
// let rev="";
// for(let i =str.length-1;i>=0;i--){
//     rev += str[i];
// }
// console.log(rev);


//palindrome 
// let str = "madam";
// let rev ="";
// for(let i= str.length-1;i>=0;i--){
//     rev +=str[i];


// }
// console.log(str===rev?"palindrome":"Not palindrome");

//vowels & consonants
// let str = "CSS";
// let vowels =0,consonants = 0;
// str = str.toLowerCase();
// for(let ch of str){
//     if("aeiou".includes(ch))
//         vowels++;
//     else if(ch >= 'a', ch<='z')
//         consonants++;
// }
// console.log("vowels:", vowels);
// console.log("consonants:", consonants);


//find the number of words in a string
// let  str ="welcome";
// let words = str.trim().split(/\+/);
// console.log("Number of words:", words.length)

//anagrams
let str1 ="lisent";
let str2 ="silen";
let s1= str1.split("").sort().join("");
let s2= str2.split("").sort().join("");
console.log(s1===s2?"anagram":"Not anagrram");