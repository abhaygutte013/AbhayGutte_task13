let num = parseInt(prompt("Enter a number:"));
let remainder = num % 2;
let evenMsg = "The number " + num + " is even.";
let oddMsg = "The number " + num + " is odd.";

if (remainder === 0) {
    console.log(evenMsg);
} else {
    console.log(oddMsg);
}