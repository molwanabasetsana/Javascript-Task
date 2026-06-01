let temperature = 20;

if (temperature < 0) {
    console.log("It's freezing!");
}
else if (temperature >= 0 && temperature <= 15) {
    console.log("It's cold.");
}
else if (temperature >= 16 && temperature <= 25) {
    console.log("It's mild.");
}
else {
    console.log("It's warm.");
}

let weather;

if (temperature < 0) {
    weather = "freezing";
}
else if (temperature >= 0 && temperature <= 15) {
    weather = "cold";
}
else if (temperature >= 16 && temperature <= 25) {
    weather = "mild";
}
else {
    weather = "warm";
}

switch (weather) {
    case "freezing":
        console.log("It's freezing!");
        break;

    case "cold":
        console.log("It's cold.");
        break;

    case "mild":
        console.log("It's mild.");
        break;

    case "warm":
        console.log("It's warm.");
        break;

    default:
        console.log("Invalid temperature");
}

let number = 12;

if (number % 2 === 0 && number % 3 === 0) {
    console.log("Divisible by both.");
}
else if (number % 2 === 0) {
    console.log("Divisible by 2.");
}
else if (number % 3 === 0) {
    console.log("Divisible by 3.");
}
else {
    console.log("Not divisible by 2 or 3.");
}

let result;

if (number % 2 === 0 && number % 3 === 0) {
    result = "both";
}
else if (number % 2 === 0) {
    result = "two";
}
else if (number % 3 === 0) {
    result = "three";
}
else {
    result = "none";
}

switch (result) {
    case "both":
        console.log("Divisible by both.");
        break;

    case "two":
        console.log("Divisible by 2.");
        break;

    case "three":
        console.log("Divisible by 3.");
        break;

    case "none":
        console.log("Not divisible by 2 or 3.");
        break;

    default:
        console.log("Invalid input.");
}
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

let sum = 0;

for (let i = 1; i <= 100; i++) {
    sum += i;
}

console.log(sum);

const numbers1 = [1, 2, 3, 4, 5];

for (let i = 0; i < numbers1.length; i++) {
    console.log(numbers1[i]);
}

const numbers2 = [3, 7, 2, 5, 10, 6];

let largest = numbers2[0];

for (let i = 1; i < numbers2.length; i++) {
    if (numbers2[i] > largest) {
        largest = numbers2[i];
    }
}

console.log("Largest number:", largest);

let count = 1;

while (count <= 10) {
    console.log(count);
    count++;
}

let even = 1;

while (even <= 20) {
    if (even % 2 === 0) {
        console.log(even);
    }
    even++;
}

let num = 1;
let total = 0;

while (num <= 100) {
    total += num;
    num++;
}

console.log(total);

let multiple = 1;

while (multiple < 50) {
    if (multiple % 5 === 0) {
        console.log(multiple);
    }
    multiple++;
}

let i = 1;

do {
    console.log(i);
    i++;
}
while (i <= 10);


let j = 1;
let doWhileSum = 0;

do {
    doWhileSum += j;
    j++;
}
while (j <= 100);

console.log(doWhileSum);

/*
let userNumber;

do {
    userNumber = Number(prompt("Enter a number greater than 10"));
}
while (userNumber <= 10);

console.log("Valid number entered:", userNumber);
*/

/*
let secretNumber = 7;
let guess;

do {
    guess = Number(prompt("Guess a number between 1 and 10"));
}
while (guess !== secretNumber);

console.log("Congratulations! You guessed correctly.");
*/