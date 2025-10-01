console.log("Hello World!");

//Variables
let myName = "John"; // Using let for block-scoped variable
const birthYear = 1990; // Using const for constant value
var isStudent = true; // Using var for global scope and function-scoped variable
printInfo(myName, birthYear, isStudent);

function printInfo(name, year, student) {
    console.log("Name: " + name);
    console.log("Birth Year: " + year);
    console.log("Is Student: " + student);
}

// Concatenation vs. Interpolation
let age = 2025 - birthYear;

// Concatenation
console.log("Hello, my name is " + myName + ", I am " + age + " years old.");

// Interpolation (Template Literals)
console.log(`Hello, my name is ${myName}, I am ${age} years old.`);