//=============================
//     Practical Loops
//         Part 1 
//=============================

console.log("Part 1 - Fizz Buzz");

for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("Fizz Buzz");
    continue;
  }
// Checking to see if the numbers are divisible by 3
// If divisible by 3 they turn into "Fizz" numbers
  if (i % 3 === 0) {
    console.log("Fizz");
    continue;
  }
// Checking to see if the numbers are divisible by 5
// If divisible by 5 they turn into "Fuzz" numbers
  if (i % 5 === 0) {
    console.log("Buzz");
    continue;
  }
// If not divisble simply log it 
  console.log(i);
}

//=============================
//     Practical Loops
//         Part 2 
//=============================

console.log("Part 2 - Prime Time");

// Starting number
let n = 9;

// Checking numbers after n
let currentNumber = n + 1;

// Keep looping until we find a prime number
// Once found it completes the boolean statement
while (true) {
  let isPrime = true;

  // Check if currentNumber can be divided by any number besides 1 and itself
  // This determines if it's a prime number
  for (let i = 2; i < currentNumber; i++) {
    if (currentNumber % i === 0) {
      isPrime = false;
      break;
    }
  }

  // If the number is prime
  // Log it and stop the loop
  if (currentNumber > 1 && isPrime) {
    console.log(currentNumber);
    break;
  }

  // Move to the next number 
  // Only if currentNumber was not prime
  currentNumber++;
}