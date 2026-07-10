// ALAB 308.3.1: Practical Loops

console.log("===== Part 1: Fizz Buzz =====");

for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("Fizz Buzz");
    continue;
  }

  if (i % 3 === 0) {
    console.log("Fizz");
    continue;
  }

  if (i % 5 === 0) {
    console.log("Buzz");
    continue;
  }

  console.log(i);
}