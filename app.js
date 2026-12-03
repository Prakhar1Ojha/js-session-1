const fullName = "Prakhar Ojha";
const college = "Rai School of Technology";
const degree = "Bachelor of Engineering (CSC)";
const githubUsername = "Prakhar1Ojha";
const age = 18;

let year = 1;
let currentlyLearning = "JavaScript";
let isStudent = true;

const myDetails = {
  Name: fullName,
  College: college,
  Degree: degree,
  Year: year,
  Age: age,
  GitHub: githubUsername,
  Learning: currentlyLearning,
  "Is student": isStudent
};

console.log("Hello! This is the about me page of " + fullName);
console.table(myDetails);
