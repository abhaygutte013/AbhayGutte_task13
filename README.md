# AbhayGutte_task13
# Even or Odd Number Checker

## Objective
The objective of this assignment is to create a JavaScript program that checks whether a given number is even or odd using an if-else statement.

## Features
- Accepts a number as user input.
- Determines whether the number is even or odd.
- Displays the result in the browser console.
- Demonstrates the use of variables, operators, and conditional statements.

## Technologies Used
- JavaScript

## Program Code

```javascript
let num = parseInt(prompt("Enter a number:"));
let remainder = num % 2;
let evenMsg = "The number " + num + " is even.";
let oddMsg = "The number " + num + " is odd.";

if (remainder === 0) {
    console.log(evenMsg);
} else {
    console.log(oddMsg);
}
