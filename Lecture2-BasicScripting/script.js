
// Student name
const myName = "Joshua Gabrielle Domingo";

// Modified greeting function
const greet = (name) => {
  return `Hey ${name}! Welcome to our basic scripting activity`;
};

// Classmates list (added at least 2 more names)
const classmates = ["Ana", "Ben", "Carlo", "Kirk", "Cyrus", "Jules"];

// Store mapped results (clean output)
const greetings = classmates.map(name => greet(name));

// REQUIRED OUTPUT
console.log("=== Greeting Output ===");
console.log(greetings);

// Extra required output
console.log("Script created by:", myName);
