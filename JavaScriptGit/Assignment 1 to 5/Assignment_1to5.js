// Assignment 1
let name = "Suresh";
let age = 65;
let purchaseAmount = 5000;

let discount = 0;

if (age < 18) {
    discount += 10;
} else if (age >= 60) {
    discount += 20;
}
if (purchaseAmount > 5000) {
    discount += 5;
}
let finalAmount = purchaseAmount - (purchaseAmount * discount / 100);

console.log(`Hi ${name}! You received a total discount of ${discount}%. Final amount: ₹${finalAmount}`);

// Assignment 2
// 2: Login Validation System

// Predefined username and password
const correctUsername = "admin";
const correctPassword = "12345";

// Simulated user input
let enteredUsername = "admin";   
let enteredPassword = "12345"; 

// Validation
if (enteredUsername === correctUsername && enteredPassword === correctPassword) {
    console.log("Login successful!");
}

    else if (enteredUsername !== correctUsername && enteredPassword !== correctPassword) {
    console.log("Both incorrect");
    }
    else if (enteredUsername !== correctUsername) {
    console.log("Username is incorrect");
} 
else {
    console.log("Password is incorrect");
}

// Assignment 3: Number Analyzer Tool

// Take input (simulate with variable)
let num = -4; 
// Check positive, negative, or zero
let type;
if (num > 0) {
    type = "positive";
} else if (num < 0) {
    type = "negative";
} else {
    type = "zero";
}
// Check even or odd
let parity;
if (num % 2 === 0) {
    parity = "even";
} else {
    parity = "odd";
}

console.log(`The number ${num} is ${type} and ${parity}.`);

// Assignment 4: Shopping Eligibility Checker
let isMember = true;   
let cartValue = 1500;

if ((isMember && cartValue > 1000) || cartValue > 2000) {
    console.log("You are eligible for free delivery.");

} else {
     console.log("You are not eligible for free delivery.");
}

// Assignment 5: Grade Evaluation System
// Input marks (simulate with variable)
let marks = 85; // change this value to test

if (marks < 0 || marks > 100) {
    console.log("Invalid input");
} else if (marks >= 90) {
    console.log("Grade: A");
} else if (marks >= 75) {
    console.log("Grade: B");
} else if (marks >= 50) {
    console.log("Grade: C");
} else {
    console.log("Fail");
}
