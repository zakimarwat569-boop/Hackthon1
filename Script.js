// Q1. Student Information
// let studentName = "Ali";
// let studentAge = 20;
// let courseName = "Web and Mobile App Development";
// let isEnrolled = true;

// console.log(studentName);
// console.log(studentAge);
// console.log(courseName);
// console.log(isEnrolled);

// Q2. Shopping Bill Calculator
// let laptopPrice = 80000;
// let mousePrice = 2000;
// let keyboardPrice = 3000;

// let totalBill = laptopPrice + mousePrice + keyboardPrice;
// let flatDiscount = 5000;
// let finalPayable = totalBill - flatDiscount;

// console.log(totalBill);
// console.log(flatDiscount);
// console.log(finalPayable);

// Q3. Operators Practice
// let num1 = 20;
// let num2 = 6;

// console.log(num1 + num2);
// console.log(num1 - num2);
// console.log(num1 * num2);
// console.log(num1 / num2);
// console.log(num1 % num2);

// Section B - Conditional Statements

// Q4. Even or Odd
// let checkNumber = prompt("Enter the number");

// if (checkNumber % 2 === 0) {
//   alert(checkNumber + " is Even");
// } else {
//   alert(checkNumber + " is Odd");
// }

// Q5. Positive, Negative or Zero
// let testNum = prompt("Enter the Number");

// if (testNum > 0) {
//   alert(testNum + " is Positive");
// } else if (testNum < 0) {
//   alert(testNum + " is Negative");
// } else {
//   alert("Number is Zero");
// }

// Q6. Student Grading System
// let marks = prompt("Enter Your Marks");

// if (marks >= 90 && marks <= 100) {
//   console.log   ("Grade: A+");
// } else if (marks >= 80 && marks <= 89) {
//   console.log("Grade: A");
// } else if (marks >= 70 && marks <= 79) {
//   console.log("Grade: B");
// } else if (marks >= 60 && marks <= 69) {
//   console.log("Grade: C");
// } else if (marks >= 50 && marks <= 59) {
//   console.log("Grade: D");
// } else {
//   console.log("Grade: Fail");
// }

// Q7. Login Authentication

// let correctUsername = "admin";
// let correctPassword = "12345";

// let username = "admin";
// let password = "12345";

// if (username === correctUsername && password === correctPassword) {
//   console.log("Login Successful");
// } else {
//   console.log("Invalid Credentials");
// }

// Q8. Find the Largest Number

// let a = 15;
// let b = 42;
// let c = 28;

// if (a >= b && a >= c) {
//   console.log("Largest number is:", a);
// } else if (b >= a && b >= c) {
//   console.log("Largest number is:", b);
// } else {
//   console.log("Largest number is:", c);
// }

// Q9. Discount Calculator

// let shoppingAmount = 12000;
// let discountAmount = 0;

// if (shoppingAmount > 10000) {
//   discountAmount = shoppingAmount * 0.2;
// } else if (shoppingAmount > 5000) {
//   discountAmount = shoppingAmount * 0.1;
// } else {
//   discountAmount = 0;
// }

// let finalAmount = shoppingAmount - discountAmount;
// console.log("Shopping Amount: Rs.", shoppingAmount);
// console.log("Discount: Rs.", discountAmount);
// console.log("Final Payable Amount: Rs.", finalAmount);

// Section C - Arrays

// Q10. Student Names

// let studentNames = ["Ali", "Ahmed", "Sara", "Bilal", "Zainab"];
// console.log("Complete Array:", studentNames);

// studentNames.push("Hamza");
// studentNames.pop();
// console.log("Updated Array:", studentNames);

// Q11. Product Prices

// let prices = [500, 1200, 800, 350, 1500];
// let totalPrice = 0;

// for (let i = 0; i < prices.length; i++) {
//   totalPrice = totalPrice + prices[i];
// }
// console.log("Total Price: Rs.", totalPrice);

// Q12. Array Modification
// let cities = ["Karachi", "Lahore", "Islamabad", "Peshawar", "Quetta"];

// cities.unshift("Multan");
// cities.shift();
// cities.push("Faisalabad");
// console.log("Final Cities Array:", cities);

// Section D - Objects and Arrays of Objects

// Q13. Student Object

// let student = {
//   name: "Usman",
//   age: 21,
//   course: "JavaScript",
//   marks: 88,
// };

// console.log("Name:", student.name);
// console.log("Age:", student.age);
// console.log("Course:", student.course);
// console.log("Marks:", student.marks);

// Q14. Product Object

// let product = {
//   productName: "Wireless Headphones",
//   price: 4500,
//   quantity: 2,
//   category: "Electronics",
// };

// console.log("Product Information:", product);

// Q15. Array of Student Objects
// let studentsList = [
//   { name: "Ayesha", age: 19, marks: 91 },
//   { name: "Hassan", age: 20, marks: 76 },
//   { name: "Fatima", age: 18, marks: 84 },
// ];

// for (let i = 0; i < studentsList.length; i++) {
//   console.log(
//     "Student " + (i + 1) + ":",
//     "Name =",
//     studentsList[i].name + ",",
//     "Age =",
//     studentsList[i].age + ",",
//     "Marks =",
//     studentsList[i].marks,
//   );
// }

// Section E - Loops

// Q16. Print Numbers (1 to 20)
// for (let i = 1; i <= 20; i++) {
//   console.log(i);
// }

// Q17. Even Numbers (1 to 50)
// for (let i = 1; i <= 50; i++) {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
// }

// Q18. Multiplication Table
// let tableNumber = 5;
// for (let i = 1; i <= 10; i++) {
//   console.log(tableNumber + " x " + i + " = " + tableNumber * i);
// }

// Q19. Sum of Numbers (1 to 100)
// let sum = 0;
// for (let i = 1; i <= 100; i++) {
//   sum = sum + i;
// }
// console.log(sum);

// Q20. Reverse Counting (10 down to 1)
// for (let i = 10; i >= 1; i--) {
//   console.log(i);
// }

// Section F - Functions

// Q21. Calculator Functions
// function add(x, y) {
//   return x + y;
// }

// function subtract(x, y) {
//   return x - y;
// }

// function multiply(x, y) {
//   return x * y;
// }

// function divide(x, y) {
//   return x / y;
// }

// console.log("Add (10 + 5):", add(10, 5));
// console.log("Subtract (10 - 5):", subtract(10, 5));
// console.log("Multiply (10 * 5):", multiply(10, 5));
// console.log("Divide (10 / 5):", divide(10, 5));

// Q22. Voting Eligibility
// function checkVotingEligibility(age) {
//   if (age >= 18) {
//     return "Eligible to Vote";
//   } else {
//     return "Not Eligible to Vote";
//   }
// }

// console.log("Age 20:", checkVotingEligibility(20));
// console.log("Age 15:", checkVotingEligibility(15));

// Q23. Discount Function (10% discount)
// function applyTenPercentDiscount(billAmount) {
//   let discount = billAmount * 0.1;
//   return billAmount - discount;
// }

// console.log("Bill 2000 after 10% discount: Rs.", applyTenPercentDiscount(2000));
