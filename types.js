let myName = "Prakhar";                  // 1. string
let marks = 85;                          // 2. number
let bigNumber = 1234567890123456789n;    // 3. bigint (the n at the end makes it bigint)
let isLearning = true;                   // 4. boolean
let notAssigned;                         // 5. undefined (no value given)
let emptyValue = null;                   // 6. null
let uniqueId = Symbol("id");             // 7. symbol
let student = {                          // 8. object
  name: "Prakhar",
  year: 1
};

console.log("string    ->", typeof myName);
console.log("number    ->", typeof marks);
console.log("bigint    ->", typeof bigNumber);
console.log("boolean   ->", typeof isLearning);
console.log("undefined ->", typeof notAssigned);
console.log("null      ->", typeof emptyValue);
console.log("symbol    ->", typeof uniqueId);
console.log("object    ->", typeof student);
