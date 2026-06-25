//Task 1: Employee Management System Requirements:

let employees = [
    {
        name: "Naveen",
        id: 101,
        salary: 30000
    },
    {
        name: "John",
        id: 102,
        salary: 60000
    }
];

for (let emp of employees) {
    console.log("Name: " + emp.name);
    console.log("ID: " + emp.id);
    console.log("Salary: " + emp.salary);

    if (emp.salary >= 50000) {
        console.log("Employee Eligible For Bonus");
    } else {
        console.log("Employee Not Eligible For Bonus");
    }

    console.log("------------------");
}


//Task 2: Student Result Portal Requirements:

let marks = Number(prompt("Enter Student Marks:"));

let grade;

if (marks >= 90) {
    grade = "A+";
} else if (marks >= 80) {
    grade = "A";
} else if (marks >= 70) {
    grade = "B";
} else if (marks >= 60) {
    grade = "C";
} else {
    grade = "Fail";
}

console.log("Marks: " + marks);
console.log("Grade: " + grade);

//Task 3: E-Commerce Cart Requirements:

let products = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 1000 },
    { name: "Keyboard", price: 2000 }
];

function calculateBill(products) {
    let total = 0;

    for (let product of products) {
        total += product.price;
    }

    let discount = 0;

    if (total > 5000) {
        discount = total * 0.10; // 10% discount
    }

    let finalBill = total - discount;

    console.log("Total Bill: ₹" + total);
    console.log("Discount: ₹" + discount);
    console.log("Final Bill: ₹" + finalBill);
}

calculateBill(products);


//Task 4: Login Authentication Requirements:

let username = "admin";
let password = "12345";

let result = (username === "admin" && password === "12345")
    ? "Login Success"
    : "Invalid Credentials";

console.log(result);



//Task 5: Traffic Signal System Requirements:


let color = "Red";

switch (color) {
    case "Red":
        console.log("Stop");
        break;

    case "Yellow":
        console.log("Ready");
        break;

    case "Green":
        console.log("Go");
        break;

    default:
        console.log("Invalid Color");
}


//Task 6: ATM Withdrawal System Requirements:

let balance = Number(prompt("Enter your account balance:"));
let withdrawal = Number(prompt("Enter withdrawal amount:"));

if (withdrawal <= balance) {
    balance = balance - withdrawal;
    console.log("Withdrawal Successful");
    console.log("Remaining Balance: ₹" + balance);
} else {
    console.log("Withdrawal Failed");
    console.log("Insufficient Balance");
}

//Task 7: Online Food Order Requirements:

function orderReceived(callback) {
    console.log("Order Received");
    callback();
}

function foodPreparing(callback) {
    console.log("Food Preparing");
    callback();
}

function foodDelivered() {
    console.log("Food Delivered");
}

orderReceived(function() {
    foodPreparing(function() {
        foodDelivered();
    });
});


//Task 8: Cashback Generator (Generator Function) Requirements:

function* cashbackOffers() {
    yield "10% Cashback";
    yield "20% Cashback";
    yield "50% Cashback";
    yield "Better Luck Next Time";
}

let offers = cashbackOffers();

console.log(offers.next().value);
console.log(offers.next().value);
console.log(offers.next().value);
console.log(offers.next().value);



//Task 9: Hospital Patient Check Requirements:

let age = Number(prompt("Enter Age:"));
let weight = Number(prompt("Enter Weight:"));

if (age > 18) {
    if (weight > 50) {
        console.log("Eligible For Treatment");
    } else {
        console.log("Not Eligible");
    }
} else {
    console.log("Not Eligible");
}

//Task 10: Final Real-Time Project (Best for Team) Mini Employee Portal:

// Employee Array
let employ_ees = [];

// Add Employee
function addEmployee(id, name, salary) {
    employees.push({
        id: id,
        name: name,
        salary: salary
    });
    console.log("Employee Added Successfully");
}

// View Employees
function viewEmployees() {
    console.log("Employee List:");
    
    for (let emp of employ_ees) {
        console.log(
            "ID: " + emp.id +
            ", Name: " + emp.name +
            ", Salary: ₹" + emp.salary
        );
    }
}

// Calculate Bonus (Callback Function)
function calculateBonus(emp, callback) {
    let bonus = emp.salary * 0.10;
    callback(bonus);
}

// Search Employee By ID
function searchEmployee(id) {
    let found = employees.find(emp => emp.id === id);

    if (found) {
        console.log("Employee Found:");
        console.log(found);
    } else {
        console.log("Employee Not Found");
    }
}

// Delete Employee
function deleteEmployee(id) {
    let index = employees.findIndex(emp => emp.id === id);

    if (index !== -1) {
        employees.splice(index, 1);
        console.log("Employee Deleted");
    } else {
        console.log("Employee Not Found");
    }
}

// Total Employees Count
function totalEmployees() {
    console.log("Total Employees: " + employees.length);
}


// Sample Data


addEmployee(101, "Vijay", 50000);
addEmployee(102, "Suresh", 45000);
addEmployee(103, "Aravind", 60000);

viewEmployees();

searchEmployee(102);

calculateBonus(employees[0], function(bonus) {
    console.log("Bonus for Vijay: ₹" + bonus);
});

deleteEmployee(102);

totalEmployees();

viewEmployees();






