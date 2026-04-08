// const students = [
//   { name: "Amit", marks: [80, 75, 90] },
//   { name: "Neha", marks: [60, 55, 50] },
//   { name: "Raj", marks: [40, 45, 35] }
// ];
// const result = students.map(student => {
//   // Calculate average
//   const total = student.marks.reduce((sum, mark) => sum + mark, 0);
//   const avg = total / student.marks.length;
// // Assign result
//   let status;
//   if (avg >= 75) {
//     status = "Distinction";
//   } else if (avg >= 50) {
//     status = "Pass";
//   } else {
//     status = "Fail";
//   }

//   // Return updated object
//   return {
//     ...student,
//     average: avg,
//     result: status
//   };
// });

// console.log(result); 

// 2: Shopping Cart Analyzer

// function cartAnalyzer(...items) {
//   let totalAmount = 0;
//   let totalQuantity = 0;

//   items.forEach(item => {
//     totalAmount += item.price * item.quantity;
//     totalQuantity += item.quantity;
//   });

//   return {
//     totalAmount,
//     totalQuantity
//   };
// }

// const result = cartAnalyzer(
//   { name: "Shirt", price: 500, quantity: 2 },
//   { name: "Shoes", price: 1000, quantity: 1 },
//   { name: "Cap", price: 200, quantity: 3 }
// );

// console.log(result);

// // / 3: User Profile Updater

// function updateUserProfile(user, newCity, profession) {
//   const updatedUser = {
//      ...user,
//      city: newCity,
//        profession: profession
//        };

//        return updatedUser;
// }
// const user = {
//   name: "Twisha",
//   age: 21,
//   city: "Vadodara"
// };
// const updatedProfile = updateUserProfile(user, "Ahmedabad", "Software Tester");
// console.log("Original:", user);
// console.log("Updated:", updatedProfile);

// 4: Product Filter & Transform
// const products = [
//   { name: "Laptop", price: 50000 },
//   { name: "Mouse", price: 500 },
//   { name: "Phone", price: 20000 },
//   { name: "Keyboard", price: 800 }
// ];
// const result = products
//   .filter(product => product.price > 1000)
//   .map(product => {
//     return {
//       ...product,
//       discountedPrice: product.price * 0.9
//     };
//   });

// console.log(result);


// 5: Dynamic Number Processor
 const arr = [1,2,3,4,5]

let evenNumbers = [];
let oddNumbers = [];

let evenSum = 0;
let oddSum = 0;

arr.forEach(num => {
  if (num % 2 === 0) {
    evenNumbers.push(num);
    evenSum += num;
  } else {
    oddNumbers.push(num);
    oddSum += num;
  }
});

console.log("Even Numbers:", evenNumbers);
console.log("Odd Numbers:", oddNumbers);
console.log("Sum of Even:", evenSum);
console.log("Sum of Odd:", oddSum);

