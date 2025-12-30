
//Create object using object literal
//  let student ={
//     Name: "Sujitha",
//     Age:23,
//     course: "Btech"

//  };
//  console.log(student);


 //Create object using Constructor Function
//  function Student(Name, age, course){
//     this.Name = Name;
//     this.age = age;
//     this.course = course;


//  }
//  let s1 =  new Student("Sujitha", 23, "Btech");
//  console.log(s1);


//Access Object properties
// let Student = {
//     Name : "Suji",
//     Age : 23
// };
// console.log(Student.Name);
// console.log(Student["Age"]);


//Add & delete the objects

// let car = {
//     model : "azo",
//     color:"Red"


// };
// car.Number = 12417;
// delete car.model;
// console.log(car)


//iterate object using for... in

// let student = {
//     name: "suji",
//     age: 23
// };
// for(let key in student){
//     console.log(key+ ":"  +student[key]);
// }



//Nested Objects

// let emp = {
//     id : 1234,
//     age:60,
//     name:"Ramu",
//     address: {
//         city:"hyd",
//         roadno: 123

//     }

// };
// console.log(emp);


//objects with method
//  let Student = {
//     name :"Suji",
//     greet:function(){
//         return("hello" +this.name);
//     }
//  };
//  console.log(Student.greet());


// object destructing

// let book={
//     name:"novel",
//     pages:500
// };
// let{name,pages} =book
// console.log(name,pages);

//convert object into array

// let obj ={a:1, b:2, c:3};
// let keys = Object.keys(obj);
// let values = Object.values(obj);
// let entries = Object.entries(obj);
// console.log(keys);
// console.log(values);
// console.log(entries);


//clone an object
// let obj1={x:11,y:15};
// let obj2=Object.assign({}, obj1);
// console.log(obj2);

//using spread operator
// let obj1={x:12,y:16};
// let obj2={...obj1};
// console.log(obj2);


