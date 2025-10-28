// ==============================
// STRING MANIPULATION FUNCTIONS
// ==============================

// 1. Reverse a String
function reverseString(str) {
  return str.split("").reverse().join("");
}
// Example: reverseString("hello") ➜ "olleh"

// 2. Count Characters
function countCharacters(str) {
  return str.length;
}
// Example: countCharacters("hello") ➜ 5

// 3. Capitalize Words
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}
// Example: capitalizeWords("hello world") ➜ "Hello World"

// ==============================
// ARRAY FUNCTIONS
// ==============================

// 4. Find Maximum
function findMax(arr) {
  return Math.max(...arr);
}
// Example: findMax([1, 5, 2, 9]) ➜ 9

// 5. Find Minimum
function findMin(arr) {
  return Math.min(...arr);
}
// Example: findMin([1, 5, 2, 9]) ➜ 1

// 6. Sum of Array
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}
// Example: sumArray([1, 2, 3, 4]) ➜ 10

// 7. Filter Array (using a condition callback)
function filterArray(arr, conditionFn) {
  return arr.filter(conditionFn);
}
// Example: filterArray([1, 2, 3, 4, 5], num => num > 3) ➜ [4, 5]

// ==============================
// MATHEMATICAL FUNCTIONS
// ==============================

// 8. Factorial (using recursion)
function factorial(n) {
  if (n < 0) return "Factorial not defined for negative numbers";
  if (n === 0) return 1;
  return n * factorial(n - 1);
}
// Example: factorial(5) ➜ 120

// 9. Prime Number Check
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}
// Example: isPrime(7) ➜ true

// 10. Fibonacci Sequence Generator
function fibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];
  
  const sequence = [0, 1];
  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence;
}
// Example: fibonacci(7) ➜ [0, 1, 1, 2, 3, 5, 8]

// ==============================
// TEST OUTPUT (optional demo)
// ==============================

console.log("=== String Functions ===");
console.log(reverseString("OpenAI"));
console.log(countCharacters("JavaScript"));
console.log(capitalizeWords("welcome to coding class"));

console.log("\n=== Array Functions ===");
console.log(findMax([3, 7, 2, 9]));
console.log(findMin([3, 7, 2, 9]));
console.log(sumArray([1, 2, 3, 4]));
console.log(filterArray([1, 2, 3, 4, 5, 6], num => num % 2 === 0));

console.log("\n=== Math Functions ===");
console.log(factorial(5));
console.log(isPrime(11));
console.log(fibonacci(10));
