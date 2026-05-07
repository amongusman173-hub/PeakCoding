// javascript.js — JavaScript course (interactive)

const JavaScriptCourse = {
  id: 'javascript',
  name: 'JavaScript Programming',
  icon: '⚡',
  description: 'Master JavaScript from fundamentals to advanced',
  difficulty: 'beginner',
  estimatedHours: 5,
  modules: [
    {
      id: 'js-basics',
      name: 'JavaScript Basics',
      lessons: [
        {
          id: 'js-hello', title: 'Hello, JavaScript!', description: 'Your first JS program',
          exercises: [
            { type: 'read-and-run', question: 'Run your first JavaScript program!',
              explanation: '`console.log()` prints output in JavaScript. You can log text, numbers, and expressions.',
              language: 'javascript',
              starterCode: 'console.log("Hello, JavaScript!");\nconsole.log("I am learning to code!");\nconsole.log(2 + 3);\nconsole.log("2 + 3 =", 2 + 3);' },
            { type: 'code-writing', question: 'Print "Hello, World!" using console.log()',
              language: 'javascript', starterCode: '// Write here\n', expectedOutput: 'Hello, World!',
              hint: 'console.log("Hello, World!");' },
            { type: 'code-writing', question: 'Print the result of 7 * 8',
              language: 'javascript', starterCode: '', expectedOutput: '56',
              hint: 'console.log(7 * 8)' },
          ]
        },
        {
          id: 'js-variables', title: 'Variables: let & const', description: 'Storing values',
          exercises: [
            { type: 'read-and-run', question: 'let and const store values. Run this!',
              explanation: '`const` is for values that never change. `let` is for values that can change. Always prefer `const` unless you need to reassign.',
              language: 'javascript',
              starterCode: 'const name = "Alice";\nconst age = 25;\nlet score = 0;\n\nconsole.log(name, "is", age, "years old");\n\nscore += 10;\nscore += 10;\nconsole.log("Score:", score);' },
            { type: 'code-writing', question: 'Declare const PI = 3.14159 and log it.',
              language: 'javascript', starterCode: '', expectedOutput: '3.14159',
              hint: 'const PI = 3.14159;\nconsole.log(PI);' },
            { type: 'code-writing', question: 'Declare let score = 0, add 10 twice, then log score.',
              language: 'javascript', starterCode: 'let score = 0;\n// add 10 twice\n', expectedOutput: '20',
              hint: 'score += 10;\nscore += 10;\nconsole.log(score);' },
            { type: 'code-writing', question: 'Use a template literal to log "Hello, Alice! You are 25 years old."',
              language: 'javascript', starterCode: 'const name = "Alice";\nconst age = 25;\n',
              expectedOutput: 'Hello, Alice! You are 25 years old.',
              hint: 'console.log(`Hello, ${name}! You are ${age} years old.`);' },
          ]
        },
        {
          id: 'js-strings', title: 'Strings', description: 'Working with text',
          exercises: [
            { type: 'read-and-run', question: 'Strings have lots of useful methods. Run this!',
              explanation: 'Strings are text. They have built-in methods like `.toUpperCase()`, `.includes()`, `.slice()`, and more.',
              language: 'javascript',
              starterCode: 'const s = "Hello, JavaScript!";\nconsole.log(s.length);\nconsole.log(s.toUpperCase());\nconsole.log(s.toLowerCase());\nconsole.log(s.includes("Java"));\nconsole.log(s.slice(0, 5));\nconsole.log(s.replace("JavaScript", "World"));' },
            { type: 'code-writing', question: 'Log the length of "Hello World".',
              language: 'javascript', starterCode: 'const s = "Hello World";\n', expectedOutput: '11',
              hint: 'console.log(s.length)' },
            { type: 'code-writing', question: 'Log "hello world" in all uppercase.',
              language: 'javascript', starterCode: 'const s = "hello world";\n', expectedOutput: 'HELLO WORLD',
              hint: 'console.log(s.toUpperCase())' },
          ]
        },
        {
          id: 'js-numbers', title: 'Numbers & Math', description: 'Arithmetic and the Math object',
          exercises: [
            { type: 'read-and-run', question: 'JavaScript has a Math object with useful functions. Run this!',
              explanation: 'The `Math` object has methods like `Math.max()`, `Math.min()`, `Math.floor()`, `Math.ceil()`, `Math.round()`, and `Math.random()`.',
              language: 'javascript',
              starterCode: 'console.log(Math.max(3, 7, 2, 9, 1));\nconsole.log(Math.min(3, 7, 2, 9, 1));\nconsole.log(Math.floor(4.9));\nconsole.log(Math.ceil(4.1));\nconsole.log(Math.round(4.5));\nconsole.log(Math.abs(-42));\nconsole.log(Math.pow(2, 10));' },
            { type: 'code-writing', question: 'Log Math.max(10, 25, 7, 18).',
              language: 'javascript', starterCode: '', expectedOutput: '25',
              hint: 'console.log(Math.max(10, 25, 7, 18))' },
            { type: 'code-writing', question: 'Log Math.floor(9.99).',
              language: 'javascript', starterCode: '', expectedOutput: '9',
              hint: 'console.log(Math.floor(9.99))' },
          ]
        },
        {
          id: 'js-booleans', title: 'Booleans & Comparisons', description: 'true, false, and operators',
          exercises: [
            { type: 'read-and-run', question: 'Booleans and comparisons. Run this!',
              explanation: 'Use `===` (strict equality) not `==`. `!==` for not equal. `&&` for AND, `||` for OR, `!` for NOT.',
              language: 'javascript',
              starterCode: 'console.log(5 > 3);\nconsole.log(5 === "5");  // false! different types\nconsole.log(5 == "5");   // true (loose equality)\nconsole.log(10 !== 20);\nconsole.log(true && false);\nconsole.log(true || false);\nconsole.log(!true);' },
            { type: 'code-writing', question: 'Log whether 10 is greater than 5 AND less than 20.',
              language: 'javascript', starterCode: '', expectedOutput: 'true',
              hint: 'console.log(10 > 5 && 10 < 20)' },
          ]
        },
      ]
    },
    {
      id: 'js-control',
      name: 'Control Flow',
      lessons: [
        {
          id: 'js-if', title: 'If / Else', description: 'Conditional logic',
          exercises: [
            { type: 'read-and-run', question: 'if/else makes decisions. Run this!',
              explanation: 'The ternary operator `condition ? a : b` is a shorthand for simple if/else.',
              language: 'javascript',
              starterCode: 'const score = 75;\n\nif (score >= 90) {\n  console.log("Grade: A");\n} else if (score >= 80) {\n  console.log("Grade: B");\n} else if (score >= 70) {\n  console.log("Grade: C");\n} else {\n  console.log("Grade: F");\n}\n\n// Ternary\nconst n = 7;\nconsole.log(n % 2 === 0 ? "even" : "odd");' },
            { type: 'code-writing', question: 'Log "Pass" if score >= 60, else "Fail". score = 75.',
              language: 'javascript', starterCode: 'const score = 75;\n',
              checkFunction: (code, result) => result.output.trim() === 'Pass',
              hint: 'if (score >= 60) { console.log("Pass"); } else { console.log("Fail"); }' },
            { type: 'code-writing', question: 'Use a ternary to log "even" or "odd" for n = 7.',
              language: 'javascript', starterCode: 'const n = 7;\n', expectedOutput: 'odd',
              hint: 'console.log(n % 2 === 0 ? "even" : "odd")' },
          ]
        },
        {
          id: 'js-loops', title: 'Loops', description: 'for, while, for...of',
          exercises: [
            { type: 'read-and-run', question: 'Three types of loops. Run this!',
              explanation: '`for` loops are great when you know the count. `while` loops when you don\'t. `for...of` loops over arrays.',
              language: 'javascript',
              starterCode: '// Classic for loop\nfor (let i = 1; i <= 5; i++) {\n  process.stdout ? process.stdout.write(i + " ") : console.log(i);\n}\nconsole.log();\n\n// While loop\nlet n = 1;\nwhile (n <= 32) { n *= 2; }\nconsole.log("First power of 2 over 32:", n);\n\n// for...of\nconst fruits = ["apple", "banana", "mango"];\nfor (const fruit of fruits) {\n  console.log(fruit);\n}' },
            { type: 'code-writing', question: 'Use a for loop to log numbers 1 to 10.',
              language: 'javascript', starterCode: '',
              checkFunction: (code, result) => result.output.includes('1') && result.output.includes('10') && code.includes('for'),
              hint: 'for (let i = 1; i <= 10; i++) { console.log(i); }' },
            { type: 'code-writing', question: 'Sum numbers 1 to 100 and log the result.',
              language: 'javascript', starterCode: 'let sum = 0;\n', expectedOutput: '5050',
              hint: 'for (let i = 1; i <= 100; i++) sum += i;\nconsole.log(sum);' },
            { type: 'code-writing', question: 'Use for...of to log each item in ["cat","dog","bird"].',
              language: 'javascript', starterCode: 'const animals = ["cat","dog","bird"];\n',
              checkFunction: (code, result) => code.includes('for') && code.includes('of') && result.output.includes('cat'),
              hint: 'for (const a of animals) { console.log(a); }' },
          ]
        },
      ]
    },
    {
      id: 'js-functions',
      name: 'Functions',
      lessons: [
        {
          id: 'js-func-basics', title: 'Functions', description: 'Define and call functions',
          exercises: [
            { type: 'read-and-run', question: 'Functions are reusable blocks of code. Run this!',
              explanation: 'Functions can be declared with `function` keyword or as arrow functions `() => {}`. Arrow functions are shorter for simple cases.',
              language: 'javascript',
              starterCode: 'function greet(name) {\n  return `Hello, ${name}!`;\n}\n\nconst square = (n) => n * n;\nconst add = (a, b) => a + b;\n\nconsole.log(greet("World"));\nconsole.log(square(7));\nconsole.log(add(3, 4));' },
            { type: 'code-writing', question: 'Create a function square(n) that returns n*n. Log square(9).',
              language: 'javascript', starterCode: '', expectedOutput: '81',
              hint: 'function square(n) { return n * n; }\nconsole.log(square(9));' },
            { type: 'code-writing', question: 'Create an arrow function multiply = (a, b) => a * b. Log multiply(6, 7).',
              language: 'javascript', starterCode: '', expectedOutput: '42',
              hint: 'const multiply = (a, b) => a * b;\nconsole.log(multiply(6, 7));' },
          ]
        },
      ]
    },
    {
      id: 'js-arrays',
      name: 'Arrays',
      lessons: [
        {
          id: 'js-array-basics', title: 'Array Basics', description: 'Create and use arrays',
          exercises: [
            { type: 'read-and-run', question: 'Arrays store lists of values. Run this!',
              explanation: 'Arrays are zero-indexed (first item is index 0). Use `.push()` to add, `.pop()` to remove from end, `.length` for size.',
              language: 'javascript',
              starterCode: 'const nums = [10, 20, 30, 40, 50];\nconsole.log(nums[0]);        // first\nconsole.log(nums[nums.length-1]); // last\nconsole.log(nums.length);\n\nnums.push(60);\nconsole.log(nums.length);\n\nconst removed = nums.pop();\nconsole.log("Removed:", removed);' },
            { type: 'code-writing', question: 'Create array [1,2,3,4,5] and log the third element.',
              language: 'javascript', starterCode: '', expectedOutput: '3',
              hint: 'const arr = [1,2,3,4,5];\nconsole.log(arr[2]);' },
            { type: 'code-writing', question: 'Push 6 onto [1,2,3,4,5] and log the new length.',
              language: 'javascript', starterCode: 'const arr = [1,2,3,4,5];\n', expectedOutput: '6',
              hint: 'arr.push(6);\nconsole.log(arr.length);' },
          ]
        },
        {
          id: 'js-array-methods', title: 'Array Methods', description: 'map, filter, reduce',
          exercises: [
            { type: 'read-and-run', question: 'map, filter, reduce are the most powerful array methods. Run this!',
              explanation: '`map` transforms each element. `filter` keeps elements that pass a test. `reduce` combines all elements into one value.',
              language: 'javascript',
              starterCode: 'const nums = [1, 2, 3, 4, 5, 6];\n\nconst doubled = nums.map(n => n * 2);\nconsole.log("doubled:", doubled);\n\nconst evens = nums.filter(n => n % 2 === 0);\nconsole.log("evens:", evens);\n\nconst sum = nums.reduce((acc, n) => acc + n, 0);\nconsole.log("sum:", sum);' },
            { type: 'code-writing', question: 'Use .map() to double every number in [1,2,3,4,5]. Log the result.',
              language: 'javascript', starterCode: 'const nums = [1,2,3,4,5];\n',
              checkFunction: (code, result) => code.includes('map') && result.output.includes('10'),
              hint: 'console.log(nums.map(n => n * 2))' },
            { type: 'code-writing', question: 'Use .filter() to keep only numbers > 3 from [1,2,3,4,5,6]. Log the result.',
              language: 'javascript', starterCode: 'const nums = [1,2,3,4,5,6];\n',
              checkFunction: (code, result) => code.includes('filter') && result.output.includes('4'),
              hint: 'console.log(nums.filter(n => n > 3))' },
            { type: 'code-writing', question: 'Use .reduce() to sum [1,2,3,4,5]. Log the result.',
              language: 'javascript', starterCode: 'const nums = [1,2,3,4,5];\n', expectedOutput: '15',
              hint: 'console.log(nums.reduce((acc, n) => acc + n, 0))' },
          ]
        },
      ]
    },
    {
      id: 'js-objects',
      name: 'Objects',
      lessons: [
        {
          id: 'js-obj-basics', title: 'Objects', description: 'Key-value pairs',
          exercises: [
            { type: 'read-and-run', question: 'Objects store key-value pairs. Run this!',
              explanation: 'Objects group related data. Access properties with `.` or `[]`. Destructuring lets you unpack properties into variables.',
              language: 'javascript',
              starterCode: 'const person = { name: "Alice", age: 30, city: "NYC" };\n\nconsole.log(person.name);\nconsole.log(person["age"]);\n\nperson.job = "Developer";\nconsole.log(Object.keys(person));\n\n// Destructuring\nconst { name, age } = person;\nconsole.log(`${name} is ${age}`);' },
            { type: 'code-writing', question: 'Create object {name:"Bob", age:25} and log name.',
              language: 'javascript', starterCode: '', expectedOutput: 'Bob',
              hint: 'const p = {name:"Bob", age:25};\nconsole.log(p.name);' },
            { type: 'code-writing', question: 'Destructure name and age from {name:"Carol", age:28} and log both.',
              language: 'javascript', starterCode: '',
              checkFunction: (code, result) => code.includes('{') && result.output.includes('Carol') && result.output.includes('28'),
              hint: 'const {name, age} = {name:"Carol", age:28};\nconsole.log(name, age);' },
          ]
        },
      ]
    },
  ]
};
