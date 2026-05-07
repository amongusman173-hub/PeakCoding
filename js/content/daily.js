// daily.js — 30 daily challenges (rotate by date)

const DailyChallengesList = [
  {
    day: 1,
    title: 'Hello World',
    language: 'javascript',
    description: 'Print "Hello, World!" to the console',
    starterCode: '// Day 1: Hello World\n',
    expectedOutput: 'Hello, World!',
    xpReward: 15
  },
  {
    day: 2,
    title: 'Add Two Numbers',
    language: 'javascript',
    description: 'Create a function that adds two numbers',
    starterCode: 'function add(a, b) {\n  // Your code\n}\n\nconsole.log(add(5, 3));',
    expectedOutput: '8',
    xpReward: 15
  },
  {
    day: 3,
    title: 'Even or Odd',
    language: 'python',
    description: 'Check if a number is even or odd',
    starterCode: 'def even_or_odd(n):\n    # Your code\n    pass\n\nprint(even_or_odd(7))',
    checkFunction: (code, result) => result.output.includes('odd') || result.output.includes('Odd'),
    xpReward: 15
  },
  {
    day: 4,
    title: 'Lua Hello',
    language: 'lua',
    description: 'Print a greeting in Lua',
    starterCode: '-- Print "Hello from Lua!"\n',
    expectedOutput: 'Hello from Lua!',
    xpReward: 15
  },
  {
    day: 5,
    title: 'Count Vowels',
    language: 'javascript',
    description: 'Count the number of vowels in a string',
    starterCode: 'function countVowels(str) {\n  // Your code\n}\n\nconsole.log(countVowels("hello world"));',
    expectedOutput: '3',
    xpReward: 20
  },
  {
    day: 6,
    title: 'Factorial',
    language: 'python',
    description: 'Calculate the factorial of a number',
    starterCode: 'def factorial(n):\n    # Your code\n    pass\n\nprint(factorial(5))',
    expectedOutput: '120',
    xpReward: 20
  },
  {
    day: 7,
    title: 'Lua Concatenation',
    language: 'lua',
    description: 'Concatenate two strings in Lua',
    starterCode: 'first = "Hello"\nsecond = "World"\n-- Concatenate and print\n',
    checkFunction: (code, result) => result.output.includes('HelloWorld') || result.output.includes('Hello World'),
    xpReward: 15
  },
  {
    day: 8,
    title: 'Find Maximum',
    language: 'javascript',
    description: 'Find the maximum number in an array',
    starterCode: 'function findMax(arr) {\n  // Your code\n}\n\nconsole.log(findMax([3, 7, 2, 9, 1]));',
    expectedOutput: '9',
    xpReward: 15
  },
  {
    day: 9,
    title: 'Reverse Array',
    language: 'python',
    description: 'Reverse an array without using built-in reverse',
    starterCode: 'def reverse_array(arr):\n    # Your code\n    pass\n\nprint(reverse_array([1, 2, 3, 4, 5]))',
    checkFunction: (code, result) => result.output.includes('5') && result.output.includes('1'),
    xpReward: 20
  },
  {
    day: 10,
    title: 'Lua Table Length',
    language: 'lua',
    description: 'Find the length of a Lua table',
    starterCode: 'numbers = {10, 20, 30, 40, 50}\n-- Print the length\n',
    expectedOutput: '5',
    xpReward: 15
  },
  {
    day: 11,
    title: 'Title Case',
    language: 'javascript',
    description: 'Convert a string to title case',
    starterCode: 'function titleCase(str) {\n  // Your code\n}\n\nconsole.log(titleCase("hello world"));',
    expectedOutput: 'Hello World',
    xpReward: 20
  },
  {
    day: 12,
    title: 'Sum of Digits',
    language: 'python',
    description: 'Calculate the sum of digits in a number',
    starterCode: 'def sum_of_digits(n):\n    # Your code\n    pass\n\nprint(sum_of_digits(12345))',
    expectedOutput: '15',
    xpReward: 20
  },
  {
    day: 13,
    title: 'Lua Loop',
    language: 'lua',
    description: 'Print numbers 1 to 5 using a loop',
    starterCode: '-- Use a for loop to print 1 to 5\n',
    checkFunction: (code, result) => result.output.includes('1') && result.output.includes('5'),
    xpReward: 15
  },
  {
    day: 14,
    title: 'Remove Duplicates',
    language: 'javascript',
    description: 'Remove duplicate values from an array',
    starterCode: 'function removeDuplicates(arr) {\n  // Your code\n}\n\nconsole.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]));',
    checkFunction: (code, result) => !result.error && result.output.length > 0,
    xpReward: 25
  },
  {
    day: 15,
    title: 'Palindrome Check',
    language: 'python',
    description: 'Check if a string is a palindrome',
    starterCode: 'def is_palindrome(s):\n    # Your code\n    pass\n\nprint(is_palindrome("racecar"))',
    expectedOutput: 'True',
    xpReward: 25
  },
  {
    day: 16,
    title: 'Lua Function',
    language: 'lua',
    description: 'Create a function that doubles a number',
    starterCode: 'function double(n)\n    -- Your code\nend\n\nprint(double(7))',
    expectedOutput: '14',
    xpReward: 15
  },
  {
    day: 17,
    title: 'Array Sum',
    language: 'javascript',
    description: 'Calculate the sum of all numbers in an array',
    starterCode: 'function arraySum(arr) {\n  // Your code\n}\n\nconsole.log(arraySum([1, 2, 3, 4, 5]));',
    expectedOutput: '15',
    xpReward: 15
  },
  {
    day: 18,
    title: 'FizzBuzz Mini',
    language: 'python',
    description: 'Print numbers 1-10, but "Fizz" for multiples of 3, "Buzz" for multiples of 5',
    starterCode: '# FizzBuzz for numbers 1 to 10\n',
    checkFunction: (code, result) => result.output.includes('Fizz') && result.output.includes('Buzz'),
    xpReward: 25
  },
  {
    day: 19,
    title: 'Lua String Length',
    language: 'lua',
    description: 'Find the length of a string in Lua',
    starterCode: 'text = "Programming"\n-- Print the length\n',
    expectedOutput: '11',
    xpReward: 15
  },
  {
    day: 20,
    title: 'Capitalize First',
    language: 'javascript',
    description: 'Capitalize the first letter of a string',
    starterCode: 'function capitalize(str) {\n  // Your code\n}\n\nconsole.log(capitalize("hello"));',
    expectedOutput: 'Hello',
    xpReward: 15
  },
  {
    day: 21,
    title: 'List Comprehension',
    language: 'python',
    description: 'Create a list of squares using list comprehension',
    starterCode: '# Create list of squares from 1 to 5\nsquares = \nprint(squares)',
    expectedOutput: '[1, 4, 9, 16, 25]',
    xpReward: 20
  },
  {
    day: 22,
    title: 'Lua Table Iteration',
    language: 'lua',
    description: 'Iterate through a table and print values',
    starterCode: 'fruits = {"apple", "banana", "cherry"}\n-- Print each fruit\n',
    checkFunction: (code, result) => result.output.includes('apple') && result.output.includes('banana'),
    xpReward: 20
  },
  {
    day: 23,
    title: 'String Reverse',
    language: 'javascript',
    description: 'Reverse a string without using built-in reverse',
    starterCode: 'function reverseString(str) {\n  // Your code\n}\n\nconsole.log(reverseString("hello"));',
    expectedOutput: 'olleh',
    xpReward: 20
  },
  {
    day: 24,
    title: 'Prime Check',
    language: 'python',
    description: 'Check if a number is prime',
    starterCode: 'def is_prime(n):\n    # Your code\n    pass\n\nprint(is_prime(17))',
    expectedOutput: 'True',
    xpReward: 25
  },
  {
    day: 25,
    title: 'Lua Math',
    language: 'lua',
    description: 'Calculate the power of a number',
    starterCode: 'base = 2\nexponent = 8\n-- Calculate base^exponent\n',
    expectedOutput: '256',
    xpReward: 15
  },
  {
    day: 26,
    title: 'Count Characters',
    language: 'javascript',
    description: 'Count occurrences of a character in a string',
    starterCode: 'function countChar(str, char) {\n  // Your code\n}\n\nconsole.log(countChar("hello", "l"));',
    expectedOutput: '2',
    xpReward: 20
  },
  {
    day: 27,
    title: 'Dictionary Keys',
    language: 'python',
    description: 'Get all keys from a dictionary',
    starterCode: 'data = {"name": "Alice", "age": 25, "city": "NYC"}\n# Print all keys\n',
    checkFunction: (code, result) => result.output.includes('name') && result.output.includes('age'),
    xpReward: 15
  },
  {
    day: 28,
    title: 'Lua Conditional',
    language: 'lua',
    description: 'Use if-else to check if a number is positive',
    starterCode: 'number = 15\n-- Check if positive, negative, or zero\n',
    checkFunction: (code, result) => result.output.includes('positive') || result.output.includes('Positive'),
    xpReward: 15
  },
  {
    day: 29,
    title: 'Array Filter',
    language: 'javascript',
    description: 'Filter even numbers from an array',
    starterCode: 'function filterEvens(arr) {\n  // Your code\n}\n\nconsole.log(filterEvens([1, 2, 3, 4, 5, 6]));',
    checkFunction: (code, result) => result.output.includes('2') && result.output.includes('4') && result.output.includes('6'),
    xpReward: 20
  },
  {
    day: 30,
    title: 'Fibonacci',
    language: 'python',
    description: 'Generate the first 5 Fibonacci numbers',
    starterCode: '# Generate first 5 Fibonacci numbers\n',
    checkFunction: (code, result) => result.output.includes('0') && result.output.includes('1') && result.output.includes('3'),
    xpReward: 25
  }
];

// ── Logic Gate Daily Challenges ──────────────────────────────────────────────
const LogicGateDailyChallenges = [
  {
    day: 31,
    title: 'AND Gate Truth',
    language: 'logic-gates',
    description: 'What is the output of AND(1, 0)?',
    type: 'multiple-choice',
    options: ['0', '1', 'undefined', 'error'],
    correctAnswer: 0,
    explanation: 'AND outputs 1 only when BOTH inputs are 1. Since one input is 0, the output is 0.',
    xpReward: 10
  },
  {
    day: 32,
    title: 'OR Gate Truth',
    language: 'logic-gates',
    description: 'What is the output of OR(0, 1)?',
    type: 'multiple-choice',
    options: ['0', '1', 'undefined', 'error'],
    correctAnswer: 1,
    explanation: 'OR outputs 1 when AT LEAST ONE input is 1.',
    xpReward: 10
  },
  {
    day: 33,
    title: 'NOT Gate',
    language: 'logic-gates',
    description: 'What is the output of NOT(1)?',
    type: 'multiple-choice',
    options: ['0', '1', '2', 'undefined'],
    correctAnswer: 0,
    explanation: 'NOT inverts the input. NOT(1) = 0.',
    xpReward: 10
  },
  {
    day: 34,
    title: 'NAND Gate',
    language: 'logic-gates',
    description: 'What is the output of NAND(1, 1)?',
    type: 'multiple-choice',
    options: ['0', '1', 'same as AND', 'error'],
    correctAnswer: 0,
    explanation: 'NAND is NOT AND. AND(1,1) = 1, so NAND(1,1) = 0.',
    xpReward: 10
  },
  {
    day: 35,
    title: 'XOR Gate',
    language: 'logic-gates',
    description: 'What is the output of XOR(1, 1)?',
    type: 'multiple-choice',
    options: ['0', '1', '2', 'undefined'],
    correctAnswer: 0,
    explanation: 'XOR outputs 1 when inputs are DIFFERENT. Since both are 1 (same), output is 0.',
    xpReward: 10
  },
  {
    day: 36,
    title: 'NOR Gate',
    language: 'logic-gates',
    description: 'What is the output of NOR(0, 0)?',
    type: 'multiple-choice',
    options: ['0', '1', 'same as OR', 'error'],
    correctAnswer: 1,
    explanation: 'NOR is NOT OR. OR(0,0) = 0, so NOR(0,0) = 1.',
    xpReward: 10
  },
  {
    day: 37,
    title: 'Universal Gate',
    language: 'logic-gates',
    description: 'Which gate is called the "universal gate" because you can build any other gate from it?',
    type: 'multiple-choice',
    options: ['AND', 'OR', 'NAND', 'XOR'],
    correctAnswer: 2,
    explanation: 'NAND is the universal gate — you can build AND, OR, NOT, and all other gates using only NAND gates.',
    xpReward: 15
  },
  {
    day: 38,
    title: 'Half Adder Sum',
    language: 'logic-gates',
    description: 'In a half adder, which gate produces the SUM bit?',
    type: 'multiple-choice',
    options: ['AND', 'OR', 'XOR', 'NOT'],
    correctAnswer: 2,
    explanation: 'XOR produces the sum bit. AND produces the carry bit.',
    xpReward: 15
  },
  {
    day: 39,
    title: 'Binary Basics',
    language: 'logic-gates',
    description: 'What does 1+1 equal in binary?',
    type: 'multiple-choice',
    options: ['2', '10', '11', '0'],
    correctAnswer: 1,
    explanation: '1+1 in binary = 10 (which is 2 in decimal). The sum bit is 0, carry bit is 1.',
    xpReward: 15
  },
  {
    day: 40,
    title: 'XNOR Gate',
    language: 'logic-gates',
    description: 'XNOR outputs 1 when inputs are...?',
    type: 'multiple-choice',
    options: ['Different', 'The same', 'Both 0', 'Both 1'],
    correctAnswer: 1,
    explanation: 'XNOR (Exclusive NOR) outputs 1 when inputs are the SAME. It\'s the opposite of XOR.',
    xpReward: 10
  },
];

// Add logic gate challenges to the list
DailyChallengesList.push(...LogicGateDailyChallenges);
