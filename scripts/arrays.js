var customers = ['Alice', 'Bob', 'Charlie'];

// Accessing elements by index
for (let i = 0; i < customers.length; i++) {
    console.log(customers[i]);
}

// Add a new customer
customers.push('David');

// Remove the last customer
var lastCustomer = customers.pop();
console.log("Last Customer Removed:", lastCustomer);

// Find the index of a customer
var index = customers.indexOf('Bob');
console.log("Index of Bob:", index);

// Remove a specific customer by index
if (index !== -1) {
    customers.splice(index, 1);
}

// Iterate over the customers
customers.forEach(function(customer) {
    console.log(customer);
});

// Output the final state of the array
console.log(customers);