// STRING MANIPULATION FUNCTIONS

// Reverse a String
function reverseString(str) {
  return str.split("").reverse().join("");
}

// Count Characters
function countCharacters(str) {
  return str.length;
}

// Capitalize Words
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

// ARRAY FUNCTIONS

// Find Maximum
function findMaximum(arr) {
  if (arr.length === 0) return undefined;
  return Math.max(...arr);
}

// Find Minimum
function findMinimum(arr) {
  if (arr.length === 0) return undefined;
  return Math.min(...arr);
}

// Sum of Array
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

// Filter Array
function filterArray(arr, condition) {
  return arr.filter(condition);
}

// MATHEMATICAL FUNCTIONS

// Factorial
function factorial(n) {
  if (n < 0) return undefined;
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

// Prime Number Check
function isPrime(num) {
  if (num <= 1) return false;
  if (num <= 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;

  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) return false;
  }
  return true;
}

// Fibonacci Sequence
function fibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  const fibSequence = [0, 1];
  for (let i = 2; i < n; i++) {
    fibSequence[i] = fibSequence[i - 1] + fibSequence[i - 2];
  }
  return fibSequence;
}

// Example usage:
console.log("=== String Manipulation ===");
console.log(reverseString("hello")); // "olleh"
console.log(countCharacters("JavaScript")); // 10
console.log(capitalizeWords("hello world")); // "Hello World"

console.log("\n=== Array Functions ===");
const numbers = [3, 1, 4, 1, 5, 9, 2, 6];
console.log(findMaximum(numbers)); // 9
console.log(findMinimum(numbers)); // 1
console.log(sumArray(numbers)); // 31
console.log(filterArray(numbers, (num) => num > 3)); // [4, 5, 9, 6]

console.log("\n=== Mathematical Functions ===");
console.log(factorial(5)); // 120
console.log(isPrime(17)); // true
console.log(fibonacci(8)); // [0, 1, 1, 2, 3, 5, 8, 13]
