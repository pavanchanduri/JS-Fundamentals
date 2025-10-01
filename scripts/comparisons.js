var x = 1;
console.log(x == '1');  // true (loose equality, type coercion)
console.log(x === '1'); // false (strict equality, no type coercion)

var y = 0;
console.log(y == false);  // true (loose equality, type coercion)
console.log(y === false); // false (strict equality, no type coercion)

var a = null;
var b = undefined;
console.log(a == b);  // true (loose equality, null and undefined are equal)
console.log(a === b); // false (strict equality, different types)

/*
Array Comparison
Object Comparison
*/
var arr1 = [1, 2, 3];
var arr2 = [1, 2, 3];
console.log(arr1 == arr2);  // false (different references)
console.log(arr1 === arr2); // false (different references)

var obj1 = { name: "Alice" };
var obj2 = { name: "Alice" };
console.log(obj1 == obj2);  // false (different references)
console.log(obj1 === obj2); // false (different references)

console.log(6 != '6');  // false (loose inequality, type coercion)
console.log(6 !== '6'); // true (strict inequality, no type coercion)