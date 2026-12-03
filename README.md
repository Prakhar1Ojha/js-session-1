# JS Session 1 - Homework

**Name:** Prakhar Ojha
**College:** Rai School of Technology
**Course:** Bachelor of Engineering (CSC), 1st year
**GitHub:** Prakhar1Ojha

This repo has my homework from the first JavaScript session. I have been learning JS for around a week, so everything here is written in a simple way, the way I understood it.

## What is inside

| File | Task |
| --- | --- |
| `README.md` | Task 1 - notes on var, let and const (this file) |
| `index.html` + `app.js` | Task 2 - about me page |
| `temperature.js` | Task 3 - temperature converter |
| `types.js` | Task 4 - type report |
| `predict.js` | Task 5 - predict and run |
| `reading-notes.md` | Task 6 - notes from javascript.info |

To run the `.js` files (except app.js) I used Node in the terminal, like `node temperature.js`. You can also paste the code in the browser console. For `index.html`, open it in the browser and press F12, then go to the Console tab.

---

## Task 1 - var, let and const in my own words

In JavaScript we use these three keywords to make a variable. A variable is basically a box with a name where we keep some value.

### var

`var` is the old way of making variables. It was used before 2015 (ES6). It can be changed and it can also be declared again with the same name, which is risky because I can overwrite something by mistake. Another weird thing is that it does not care about blocks like `if` or `for`, it only cares about functions.

```js
var score = 10;
var score = 20;          // no error, var allows this
console.log(score);      // 20

if (true) {
  var inside = "I am declared inside the if block";
}
console.log(inside);     // it works outside also, this is confusing
```

### let

`let` is the new way. I can change the value later, but I can't declare the same name again in the same scope. It is block scoped, so if I make it inside `{ }` then it only lives inside those brackets.

```js
let marks = 70;
marks = 85;              // changing is fine
console.log(marks);      // 85

// let marks = 90;       // this gives SyntaxError, already declared

if (true) {
  let secret = "only inside this block";
  console.log(secret);   // works here
}
// console.log(secret);  // ReferenceError, secret is not defined here
```

### const

`const` is for values that should not change. We have to give the value when we declare it, and we can't assign a new value later. It is also block scoped like `let`.

```js
const pi = 3.14;
console.log(pi);         // 3.14

// pi = 3.15;            // TypeError: Assignment to constant variable.
```

One thing that confused me at first: if a `const` holds an array or object, we can still change what is *inside* it. We just can't point the name to a totally new array or object.

```js
const fruits = ["apple", "banana"];
fruits.push("mango");    // allowed
console.log(fruits);     // ["apple", "banana", "mango"]

// fruits = ["grapes"];  // not allowed, this is reassigning
```

### Quick comparison

| | var | let | const |
| --- | --- | --- | --- |
| Scope | function | block | block |
| Can change value | yes | yes | no |
| Can redeclare | yes | no | no |
| Must give value at start | no | no | yes |

### What I will use

I will use `const` by default, and `let` only when I know the value is going to change (like a counter). I will try to avoid `var`, but I still need to understand it because I will see it in old code and tutorials.
