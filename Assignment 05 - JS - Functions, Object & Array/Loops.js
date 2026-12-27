// 1. Print Numbers 1 to 10
console.log("1. Numbers 1 to 10");

for (let i = 1; i <= 10; i++) {
    console.log(i);
}


// 2. Sum of First N Numbers
console.log("2. Sum of First N Numbers");

let n = 10;
let i = 1;
let sum = 0;

while (i <= n) {
    sum += i;
    i++;
}

console.log("Sum:", sum);


// 3. Multiplication Table
console.log("3. Multiplication Table");

let num = 5;

for (let i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}


// 4. Factorial Calculation
console.log("4. Factorial Calculation");

let factNum = 5;
let factorial = 1;
let j = 1;

while (j <= factNum) {
    factorial *= j;
    j++;
}

console.log("Factorial:", factorial);


// 5. Reverse Counting
console.log("5. Reverse Counting");

for (let i = 10; i >= 1; i--) {
    console.log(i);
}


// 6. Even Numbers Up to N
console.log("6. Even Numbers Up to N");

let limit = 20;
let k = 2;

do {
    if (k <= limit) {
        console.log(k);
    }
    k += 2;
} while (k <= limit);


// 7. Sum of Digits
console.log("7. Sum of Digits");

let digitNum = 1234;
let digitSum = 0;

digitNum = Math.abs(digitNum);

while (digitNum > 0) {
    digitSum += digitNum % 10;
    digitNum = Math.floor(digitNum / 10);
}

console.log("Sum of digits:", digitSum);


// 8. Fibonacci Series (First 10 Terms)
console.log("8. Fibonacci Series");

let first = 0;
let second = 1;

for (let i = 1; i <= 10; i++) {
    console.log(first);

    let next = first + second;
    first = second;
    second = next;
}


// 9. Guessing Game
// console.log("9. Guessing Game");

// let secretNumber = 7;
// let guess;

// do {
//     guess = Number(prompt("Guess a number between 1 and 10:"));

//     if (guess !== secretNumber) {
//         console.log("Wrong guess! Try again.");
//     } else {
//         console.log("Congratulations! Correct guess.");
//     }
// } while (guess !== secretNumber);


// 10. Prime Number Check
console.log("10. Prime Number Check");

let primeNum = 17;
let isPrime = primeNum >= 2;

for (let i = 2; i <= Math.sqrt(primeNum); i++) {
    if (primeNum % i === 0) {
        isPrime = false;
        break;
    }
}

if (isPrime) {
    console.log(primeNum + " is a Prime Number");
} else {
    console.log(primeNum + " is Not a Prime Number");
}