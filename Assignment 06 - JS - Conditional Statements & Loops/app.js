// Q1: Create a function that takes an array of numbers and returns a new array where each number is squared. Use map method.

const numbers = [2, 3, 4, 5];

function squareNumbers(arr) {
    return arr.map(n => Math.pow(n, 2));
}

console.log("Q1:", squareNumbers(numbers));


// Q2: Write a function that takes an array of objects with name and age properties. Filter out only the users whose age is greater than 18.

const users = [
    { name: "Ali", age: 20 },
    { name: "Ahmed", age: 16 },
    { name: "Sara", age: 25 },
    { name: "Ayesha", age: 17 }
];

function filterAdults(arr) {
    return arr.filter(user => user.age > 18);
}

console.log("Q2:", filterAdults(users));


// Q3: Given an array of products with price, use reduce to calculate the total price of all products.

const products = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 30000 },
    { name: "Tablet", price: 20000 }
];

const totalPrice = products.reduce((total, product) => {
    return total + product.price;
}, 0);

console.log("Q3: Total Price:", totalPrice);


// Q4: Create an array of students with marks. Sort the array in descending order based on marks.

const students = [
    { name: "Ali", marks: 75 },
    { name: "Sara", marks: 90 },
    { name: "Ahmed", marks: 65 },
    { name: "Ayesha", marks: 85 }
];

students.sort((a, b) => b.marks - a.marks);

console.log("Q4:", students);


// Q5: Write a function that takes an array of strings and finds the first string with length greater than 5 using find method.

const words = ["Apple", "Banana", "Cat", "Orange", "Dog"];

function findLongString(arr) {
    return arr.find(word => word.length > 5);
}

console.log("Q5:", findLongString(words));


// Q6: Create an object named person with properties firstName, lastName and a method fullName that returns the full name using this keyword. Explain how this works in this context.

const person = {
    firstName: "Ali",
    lastName: "Khan",

    fullName: function() {
        return this.firstName + " " + this.lastName;
    }
};

console.log("Q6:", person.fullName());

// Q7: What will be the output of this code and why? Create an example to show the difference between regular function and arrow function when using this inside an object.

const example = {
    name: "JavaScript",

    regularFunction: function() {
        return this.name;
    },

    arrowFunction: () => {
        return this.name;
    }
};

console.log("Q7 Regular Function:", example.regularFunction());
console.log("Q7 Arrow Function:", example.arrowFunction());

// Q8: Write a function that takes an array of numbers, filters even numbers, then doubles them using map, and finally returns the sum of those doubled numbers using reduce. Do it in a chain.

const values = [1, 2, 3, 4, 5, 6];

function calculateSum(arr) {
    return arr
        .filter(num => num % 2 === 0)
        .map(num => num * 2)
        .reduce((sum, num) => sum + num, 0);
}

console.log("Q8:", calculateSum(values));


// Q9: Create an array of employees with name, department and salary. Write code to:
// a) Find an employee who works in HR department
// b) Sort employees by salary in ascending order

const employees = [
    { name: "Ali", department: "IT", salary: 50000 },
    { name: "Sara", department: "HR", salary: 40000 },
    { name: "Ahmed", department: "Finance", salary: 60000 },
    { name: "Ayesha", department: "HR", salary: 45000 }
];

// a) Find an employee in HR department
const hrEmployee = employees.find(employee => {
    return employee.department === "HR";
});

console.log("Q9 (a):", hrEmployee);

// b) Sort employees by salary in ascending order
const sortedEmployees = [...employees].sort((a, b) => {
    return a.salary - b.salary;
});

console.log("Q9 (b):", sortedEmployees);


// Q10: Create a function that takes an object and returns an array of its keys and values separately, then create a new object from an array of key-value pairs. Use Object.keys, Object.values, and Object.fromEntries.

const student = {
    name: "Ali",
    age: 21,
    course: "JavaScript"
};

function getKeysAndValues(obj) {
    const keys = Object.keys(obj);
    const values = Object.values(obj);

    return {
        keys: keys,
        values: values
    };
}

console.log("Q10 Keys and Values:", getKeysAndValues(student));

// Create a new object using Object.fromEntries()

const entries = [
    ["name", "Sara"],
    ["age", 22],
    ["course", "Web Development"]
];

const newObject = Object.fromEntries(entries);

console.log("Q10 New Object:", newObject);
