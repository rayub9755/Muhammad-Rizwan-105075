// 1. Positive, Negative, or Zero
let num1 = 1;

if (num1 > 0) {
    console.log("1. Positive");
} else if (num1 < 0) {
    console.log("1. Negative");
} else {
    console.log("1. Zero");
}

// 2. Even or Odd
let num2 = 2;

if (num2 % 2 === 0) {
    console.log("2. Even");
} else {
    console.log("2. Odd");
}

// 3. Largest of Two Numbers
let a = 10;
let b = 20;

if (a > b) {
    console.log("3. Largest: " + a);
} else if (b > a) {
    console.log("3. Largest: " + b);
} else {
    console.log("3. Both numbers are equal");
}

// 4. Grade Evaluation
let percentage = 85;

if (percentage < 0 || percentage > 100) {
    console.log("4. Invalid percentage");
} else if (percentage >= 80) {
    console.log("4. Grade A");
} else if (percentage >= 70) {
    console.log("4. Grade B");
} else if (percentage >= 60) {
    console.log("4. Grade C");
} else if (percentage >= 50) {
    console.log("4. Grade D");
} else {
    console.log("4. Grade F");
}

// 5. Leap Year Check
let year = 2024;

if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    console.log("5. Leap Year");
} else {
    console.log("5. Not a Leap Year");
}

// 6. Day of Week Using Switch
let day = 1;

switch (day) {
    case 1:
        console.log("6. Monday");
        break;
    case 2:
        console.log("6. Tuesday");
        break;
    case 3:
        console.log("6. Wednesday");
        break;
    case 4:
        console.log("6. Thursday");
        break;
    case 5:
        console.log("6. Friday");
        break;
    case 6:
        console.log("6. Saturday");
        break;
    case 7:
        console.log("6. Sunday");
        break;
    default:
        console.log("6. Invalid day");
}

// 7. Calculator Using Switch
let x = 10;
let y = 5;
let operator = "+";

switch (operator) {
    case "+":
        console.log("7. Result: " + (x + y));
        break;
    case "-":
        console.log("7. Result: " + (x - y));
        break;
    case "*":
        console.log("7. Result: " + (x * y));
        break;
    case "/":
        if (y !== 0) {
            console.log("7. Result: " + (x / y));
        } else {
            console.log("7. Cannot divide by zero");
        }
        break;
    default:
        console.log("7. Invalid operator");
}

// 8. Vowel or Consonant
let ch = "a";

switch (ch.toLowerCase()) {
    case "a":
    case "e":
    case "i":
    case "o":
    case "u":
        console.log("8. Vowel");
        break;
    default:
        if (/^[a-z]$/i.test(ch)) {
            console.log("8. Consonant");
        } else {
            console.log("8. Invalid character");
        }
}

// 9. Traffic Light System
let color = "Red";

switch (color.toLowerCase()) {
    case "red":
        console.log("9. Stop");
        break;
    case "yellow":
        console.log("9. Wait");
        break;
    case "green":
        console.log("9. Go");
        break;
    default:
        console.log("9. Invalid color");
}

// 10. Menu-Driven Program
let choice = 1;
let balance = 1000;
let amount = 500;

switch (choice) {
    case 1:
        console.log("10. Balance: " + balance);
        break;
    case 2:
        balance += amount;
        console.log("10. Deposited: " + amount);
        console.log("New Balance: " + balance);
        break;
    case 3:
        if (amount > 0 && amount <= balance) {
            balance -= amount;
            console.log("10. Withdrawn: " + amount);
            console.log("New Balance: " + balance);
        } else {
            console.log("10. Invalid amount or insufficient balance");
        }
        break;
    case 4:
        console.log("10. Exit");
        break;
    default:
        console.log("10. Invalid choice");
}