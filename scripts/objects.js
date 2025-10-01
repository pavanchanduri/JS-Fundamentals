var customer = {
    firstName: "John",
    lastName: "Doe",
    age: 30,
    isMember: true
};

console.log("Customer Info:");
console.log(customer);

// Modifying object properties
customer.age = 31; // Update age
customer.isMember = false; // Update membership status

console.log("Updated Customer Info:");
console.log(`First Name: ${customer.firstName}`);
console.log('Last Name:', customer['lastName']);
console.log('Age:', customer['age']);
console.log('Is Member:', customer['isMember']);

// Adding new properties
customer.email = "john.doe@example.com";    
customer['phone'] = '123-456-7890';

console.log("Customer Info with New Properties:");
console.log(customer);

// Deleting properties
delete customer.phone;

console.log("Customer Info after Deleting Phone:");
console.log(customer);

// Looping through object properties
console.log("Customer Properties:");
for (let key in customer) {
    console.log(`${key}: ${customer[key]}`);
}

// Checking property existence
console.log("Has email?", customer.hasOwnProperty('email')); // true
console.log("Has phone?", customer.hasOwnProperty('phone')); // false

// Object methods
customer.getFullName = function() {
    return `${this.firstName} ${this.lastName}`;
};

console.log("Customer Full Name:", customer.getFullName());