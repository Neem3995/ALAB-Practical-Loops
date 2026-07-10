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

//=============================
//     Practical Loops
//         Part 3 
//=============================

console.log("Part 3 - Feeling Loopy");

const csvString =
  "ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor's Assistant,26";

let cell1 = "";
let cell2 = "";
let cell3 = "";
let cell4 = "";

let currentCell = 1;

for (const char of csvString) {
  // When we find a comma
  // move to the next cell
  if (char === ",") {
    currentCell++;
    continue;
  }

  // When a new line is found, print the row and reset the cells
  // Implementing the \n command for the first time, very exciting 
  if (char === "\n") {
    console.log(cell1, cell2, cell3, cell4);

    cell1 = "";
    cell2 = "";
    cell3 = "";
    cell4 = "";

    currentCell = 1;
    continue;
  }

  // Store each character in the correct cell
  // I believe i did this right
  if (currentCell === 1) {
    cell1 += char;
  } else if (currentCell === 2) {
    cell2 += char;
  } else if (currentCell === 3) {
    cell3 += char;
  } else if (currentCell === 4) {
    cell4 += char;
  }
}

// Print the last row
// Now that everything is typed out
console.log(cell1, cell2, cell3, cell4);