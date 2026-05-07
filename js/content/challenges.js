// challenges.js — Code challenges (easy/medium/hard)

const ChallengesList = [
  // ─── JavaScript ───────────────────────────────────────────────────────────
  {
    id: 'fizzbuzz',
    title: 'FizzBuzz',
    difficulty: 'easy',
    language: 'javascript',
    description: 'Print numbers 1-100. For multiples of 3 print "Fizz", for multiples of 5 print "Buzz", for multiples of both print "FizzBuzz".',
    starterCode: '// Write your FizzBuzz solution\nfor (let i = 1; i <= 100; i++) {\n  \n}',
    checkFunction: (code, result) => {
      return result.output.includes('Fizz') && result.output.includes('Buzz') && result.output.includes('FizzBuzz');
    },
    xpReward: 30
  },
  {
    id: 'reverse-string',
    title: 'Reverse a String',
    difficulty: 'easy',
    language: 'javascript',
    description: 'Write a function that reverses a string and print the result for "hello".',
    starterCode: 'function reverseString(str) {\n  // Your code here\n}\n\nconsole.log(reverseString("hello"));',
    expectedOutput: 'olleh',
    xpReward: 20
  },
  {
    id: 'palindrome',
    title: 'Palindrome Checker',
    difficulty: 'easy',
    language: 'javascript',
    description: 'Check if a string is a palindrome (reads the same forwards and backwards).',
    starterCode: 'function isPalindrome(str) {\n  // Your code here\n}\n\nconsole.log(isPalindrome("racecar"));\nconsole.log(isPalindrome("hello"));',
    checkFunction: (code, result) => {
      return result.output.includes('true') && result.output.includes('false');
    },
    xpReward: 25
  },
  {
    id: 'fibonacci',
    title: 'Fibonacci Sequence',
    difficulty: 'medium',
    language: 'javascript',
    description: 'Generate the first 10 numbers of the Fibonacci sequence and print them.',
    starterCode: 'function fibonacci(n) {\n  // Return array of first n Fibonacci numbers\n}\n\nconsole.log(fibonacci(10));',
    checkFunction: (code, result) => {
      return result.output.includes('0') && result.output.includes('1') && result.output.includes('34');
    },
    xpReward: 40
  },
  {
    id: 'anagram',
    title: 'Anagram Checker',
    difficulty: 'medium',
    language: 'javascript',
    description: 'Check if two strings are anagrams of each other.',
    starterCode: 'function areAnagrams(str1, str2) {\n  // Your code here\n}\n\nconsole.log(areAnagrams("listen", "silent"));\nconsole.log(areAnagrams("hello", "world"));',
    checkFunction: (code, result) => {
      return result.output.includes('true') && result.output.includes('false');
    },
    xpReward: 40
  },
  {
    id: 'binary-search',
    title: 'Binary Search',
    difficulty: 'hard',
    language: 'javascript',
    description: 'Implement binary search. Return the index of the target in a sorted array, or -1 if not found.',
    starterCode: 'function binarySearch(arr, target) {\n  // Your code here\n}\n\nconst sorted = [1, 3, 5, 7, 9, 11, 13, 15];\nconsole.log(binarySearch(sorted, 7));',
    expectedOutput: '3',
    xpReward: 60
  },
  {
    id: 'two-sum',
    title: 'Two Sum',
    difficulty: 'medium',
    language: 'javascript',
    description: 'Find two numbers in an array that add up to a target. Return their indices.',
    starterCode: 'function twoSum(nums, target) {\n  // Return indices of the two numbers\n}\n\nconsole.log(twoSum([2, 7, 11, 15], 9));',
    checkFunction: (code, result) => {
      return result.output.includes('0') && result.output.includes('1');
    },
    xpReward: 45
  },
  {
    id: 'flatten-array',
    title: 'Flatten Array',
    difficulty: 'medium',
    language: 'javascript',
    description: 'Write a function that flattens a nested array one level deep.',
    starterCode: 'function flatten(arr) {\n  // Your code here\n}\n\nconsole.log(flatten([1, [2, 3], [4, 5], 6]));',
    checkFunction: (code, result) => {
      return result.output.includes('1') && result.output.includes('2') && result.output.includes('6');
    },
    xpReward: 35
  },
  {
    id: 'count-vowels',
    title: 'Count Vowels',
    difficulty: 'easy',
    language: 'javascript',
    description: 'Count the number of vowels (a, e, i, o, u) in a string.',
    starterCode: 'function countVowels(str) {\n  // Your code here\n}\n\nconsole.log(countVowels("hello world"));',
    expectedOutput: '3',
    xpReward: 20
  },
  {
    id: 'merge-sort-js',
    title: 'Merge Sort',
    difficulty: 'hard',
    language: 'javascript',
    description: 'Implement the merge sort algorithm to sort an array.',
    starterCode: 'function mergeSort(arr) {\n  // Your code here\n}\n\nconsole.log(mergeSort([64, 34, 25, 12, 22, 11, 90]));',
    checkFunction: (code, result) => {
      return result.output.includes('11') && result.output.includes('90');
    },
    xpReward: 70
  },

  // ─── Python ───────────────────────────────────────────────────────────────
  {
    id: 'sum-array',
    title: 'Sum Array',
    difficulty: 'easy',
    language: 'python',
    description: 'Write a function that returns the sum of all numbers in a list.',
    starterCode: 'def sum_array(arr):\n    # Your code here\n    pass\n\nprint(sum_array([1, 2, 3, 4, 5]))',
    expectedOutput: '15',
    xpReward: 20
  },
  {
    id: 'prime-numbers',
    title: 'Prime Number Checker',
    difficulty: 'medium',
    language: 'python',
    description: 'Write a function that checks if a number is prime.',
    starterCode: 'def is_prime(n):\n    # Your code here\n    pass\n\nprint(is_prime(17))\nprint(is_prime(20))',
    checkFunction: (code, result) => {
      return result.output.includes('True') && result.output.includes('False');
    },
    xpReward: 35
  },
  {
    id: 'merge-sort',
    title: 'Merge Sort',
    difficulty: 'hard',
    language: 'python',
    description: 'Implement the merge sort algorithm.',
    starterCode: 'def merge_sort(arr):\n    # Your code here\n    pass\n\nprint(merge_sort([64, 34, 25, 12, 22, 11, 90]))',
    checkFunction: (code, result) => {
      return result.output.includes('11') && result.output.includes('90');
    },
    xpReward: 70
  },
  {
    id: 'word-count',
    title: 'Word Count',
    difficulty: 'easy',
    language: 'python',
    description: 'Count how many times each word appears in a string.',
    starterCode: 'def word_count(text):\n    # Return a dict of word: count\n    pass\n\nresult = word_count("the cat sat on the mat")\nprint(result["the"])',
    expectedOutput: '2',
    xpReward: 25
  },
  {
    id: 'list-comprehension',
    title: 'List Comprehension',
    difficulty: 'easy',
    language: 'python',
    description: 'Use a list comprehension to create a list of squares for numbers 1 to 10.',
    starterCode: '# Create squares list using list comprehension\nsquares = []\nprint(squares)',
    checkFunction: (code, result) => {
      return result.output.includes('1') && result.output.includes('100') && code.includes('[');
    },
    xpReward: 20
  },
  {
    id: 'reverse-list',
    title: 'Reverse a List',
    difficulty: 'easy',
    language: 'python',
    description: 'Reverse a list without using the built-in reverse() method.',
    starterCode: 'def reverse_list(lst):\n    # Your code here\n    pass\n\nprint(reverse_list([1, 2, 3, 4, 5]))',
    checkFunction: (code, result) => {
      return result.output.includes('5') && result.output.includes('1');
    },
    xpReward: 25
  },
  {
    id: 'caesar-cipher',
    title: 'Caesar Cipher',
    difficulty: 'medium',
    language: 'python',
    description: 'Implement a Caesar cipher that shifts each letter by a given amount.',
    starterCode: 'def caesar(text, shift):\n    # Your code here\n    pass\n\nprint(caesar("hello", 3))',
    expectedOutput: 'khoor',
    xpReward: 45
  },
  {
    id: 'flatten-nested',
    title: 'Flatten Nested List',
    difficulty: 'hard',
    language: 'python',
    description: 'Recursively flatten a deeply nested list.',
    starterCode: 'def flatten(lst):\n    # Your code here\n    pass\n\nprint(flatten([1, [2, [3, [4]], 5]]))',
    checkFunction: (code, result) => {
      return result.output.includes('1') && result.output.includes('4') && result.output.includes('5');
    },
    xpReward: 60
  },

  // ─── Lua ──────────────────────────────────────────────────────────────────
  {
    id: 'lua-hello',
    title: 'Hello, Lua!',
    difficulty: 'easy',
    language: 'lua',
    description: 'Print "Hello, World!" using Lua.',
    starterCode: '-- Print Hello, World!\n',
    expectedOutput: 'Hello, World!',
    xpReward: 10
  },
  {
    id: 'lua-sum',
    title: 'Sum 1 to N',
    difficulty: 'easy',
    language: 'lua',
    description: 'Write a function that returns the sum of all integers from 1 to n.',
    starterCode: 'function sumTo(n)\n  -- Your code here\nend\n\nprint(sumTo(10))',
    expectedOutput: '55',
    xpReward: 20
  },
  {
    id: 'lua-reverse-string',
    title: 'Reverse a String',
    difficulty: 'easy',
    language: 'lua',
    description: 'Reverse a string using Lua string functions.',
    starterCode: 'function reverseStr(s)\n  -- Your code here\nend\n\nprint(reverseStr("hello"))',
    expectedOutput: 'olleh',
    xpReward: 25
  },
  {
    id: 'lua-table-sum',
    title: 'Sum a Table',
    difficulty: 'easy',
    language: 'lua',
    description: 'Write a function that sums all numbers in a Lua table.',
    starterCode: 'function tableSum(t)\n  -- Your code here\nend\n\nprint(tableSum({1, 2, 3, 4, 5}))',
    expectedOutput: '15',
    xpReward: 20
  },
  {
    id: 'lua-fibonacci',
    title: 'Fibonacci in Lua',
    difficulty: 'medium',
    language: 'lua',
    description: 'Write a recursive function to compute the nth Fibonacci number.',
    starterCode: 'function fib(n)\n  -- Your code here\nend\n\nprint(fib(7))',
    expectedOutput: '13',
    xpReward: 40
  },
  {
    id: 'lua-count-vowels',
    title: 'Count Vowels in Lua',
    difficulty: 'medium',
    language: 'lua',
    description: 'Count the number of vowels in a string.',
    starterCode: 'function countVowels(s)\n  -- Your code here\nend\n\nprint(countVowels("hello world"))',
    expectedOutput: '3',
    xpReward: 35
  },
  {
    id: 'lua-closure-counter',
    title: 'Closure Counter',
    difficulty: 'hard',
    language: 'lua',
    description: 'Create a makeCounter() function that returns a counter function. Each call increments and returns the count.',
    starterCode: 'function makeCounter()\n  -- Your code here\nend\n\ncount = makeCounter()\nprint(count())\nprint(count())\nprint(count())',
    checkFunction: (code, result) => {
      return result.output.includes('1') && result.output.includes('2') && result.output.includes('3');
    },
    xpReward: 60
  },

  // ─── HTML ─────────────────────────────────────────────────────────────────
  {
    id: 'html-basic-page',
    title: 'Basic HTML Page',
    difficulty: 'easy',
    language: 'html',
    description: 'Create a valid HTML page with a title "My Page" and an h1 heading "Hello, HTML!".',
    starterCode: '<!-- Write your HTML here -->\n',
    checkFunction: (code, result) => {
      return code.includes('<!DOCTYPE') && code.includes('<h1>') && code.includes('Hello, HTML!');
    },
    xpReward: 15
  },
  {
    id: 'html-links',
    title: 'Create a Navigation',
    difficulty: 'easy',
    language: 'html',
    description: 'Create an unordered list with three navigation links: Home, About, Contact.',
    starterCode: '<!-- Create navigation links -->\n',
    checkFunction: (code, result) => {
      return code.includes('<ul>') && code.includes('<a') && code.includes('Home') && code.includes('Contact');
    },
    xpReward: 20
  },
  {
    id: 'html-form',
    title: 'Contact Form',
    difficulty: 'medium',
    language: 'html',
    description: 'Create a contact form with fields for name, email, and a message textarea, plus a submit button.',
    starterCode: '<!-- Create a contact form -->\n',
    checkFunction: (code, result) => {
      return code.includes('<form') && code.includes('type="email"') && code.includes('<textarea') && code.includes('<button');
    },
    xpReward: 35
  },
  {
    id: 'html-table',
    title: 'Data Table',
    difficulty: 'medium',
    language: 'html',
    description: 'Create an HTML table with headers (Name, Age, City) and at least two rows of data.',
    starterCode: '<!-- Create a data table -->\n',
    checkFunction: (code, result) => {
      return code.includes('<table') && code.includes('<th>') && code.includes('<td>') && code.includes('<tr>');
    },
    xpReward: 30
  },
  {
    id: 'html-semantic',
    title: 'Semantic Layout',
    difficulty: 'hard',
    language: 'html',
    description: 'Create a semantic HTML page with header, nav, main, article, aside, and footer elements.',
    starterCode: '<!-- Create semantic layout -->\n',
    checkFunction: (code, result) => {
      return code.includes('<header') && code.includes('<nav') && code.includes('<main') && code.includes('<footer');
    },
    xpReward: 50
  },

  // ─── CSS ──────────────────────────────────────────────────────────────────
  {
    id: 'css-center',
    title: 'Center a Box',
    difficulty: 'easy',
    language: 'css',
    description: 'Write CSS to center a div both horizontally and vertically using flexbox.',
    starterCode: '/* Center the .box element */\n.container {\n  \n}\n\n.box {\n  width: 100px;\n  height: 100px;\n}',
    checkFunction: (code, result) => {
      return code.includes('flex') && (code.includes('center') || code.includes('justify-content'));
    },
    xpReward: 20
  },
  {
    id: 'css-card',
    title: 'Style a Card',
    difficulty: 'easy',
    language: 'css',
    description: 'Style a .card element with a white background, rounded corners, box shadow, and padding.',
    starterCode: '/* Style the card */\n.card {\n  \n}',
    checkFunction: (code, result) => {
      return code.includes('border-radius') && code.includes('box-shadow') && code.includes('padding');
    },
    xpReward: 25
  },
  {
    id: 'css-responsive',
    title: 'Responsive Grid',
    difficulty: 'medium',
    language: 'css',
    description: 'Create a CSS grid that shows 3 columns on desktop and 1 column on mobile (max-width: 600px).',
    starterCode: '/* Create responsive grid */\n.grid {\n  \n}\n\n@media (max-width: 600px) {\n  .grid {\n    \n  }\n}',
    checkFunction: (code, result) => {
      return code.includes('grid') && code.includes('@media') && code.includes('600px');
    },
    xpReward: 40
  },
  {
    id: 'css-animation',
    title: 'Pulse Animation',
    difficulty: 'medium',
    language: 'css',
    description: 'Create a CSS animation that makes an element pulse (scale up and down) continuously.',
    starterCode: '/* Create pulse animation */\n@keyframes pulse {\n  \n}\n\n.pulse {\n  \n}',
    checkFunction: (code, result) => {
      return code.includes('@keyframes') && code.includes('animation') && (code.includes('scale') || code.includes('transform'));
    },
    xpReward: 45
  },
  {
    id: 'css-navbar',
    title: 'Sticky Navbar',
    difficulty: 'hard',
    language: 'css',
    description: 'Style a navbar that sticks to the top of the page, has a dark background, and spaces nav links evenly.',
    starterCode: '/* Style sticky navbar */\nnav {\n  \n}\n\nnav a {\n  \n}',
    checkFunction: (code, result) => {
      return code.includes('sticky') || code.includes('fixed') && code.includes('top') && code.includes('flex');
    },
    xpReward: 50
  }
];

// ─── Python Challenges ────────────────────────────────────────────────────────
const PythonChallenges = [
  {
    id: 'py-hello', title: 'Python Hello World', difficulty: 'easy', language: 'python',
    description: 'Print "Hello, World!" using Python.',
    starterCode: '# Print Hello, World!\n',
    checkFunction: (code, result) => result.output.includes('Hello, World!'),
    xpReward: 10
  },
  {
    id: 'py-fizzbuzz', title: 'Python FizzBuzz', difficulty: 'easy', language: 'python',
    description: 'Print numbers 1-20. For multiples of 3 print "Fizz", multiples of 5 print "Buzz", both print "FizzBuzz".',
    starterCode: 'for i in range(1, 21):\n    pass\n',
    checkFunction: (code, result) => result.output.includes('Fizz') && result.output.includes('Buzz'),
    xpReward: 25
  },
  {
    id: 'py-reverse', title: 'Reverse a String', difficulty: 'easy', language: 'python',
    description: 'Write a function reverse(s) that returns the string reversed. Print reverse("hello").',
    starterCode: 'def reverse(s):\n    pass\n\nprint(reverse("hello"))\n',
    checkFunction: (code, result) => result.output.trim() === 'olleh',
    xpReward: 20
  },
  {
    id: 'py-palindrome', title: 'Palindrome Check', difficulty: 'easy', language: 'python',
    description: 'Write is_palindrome(s) that returns True if s is a palindrome. Test with "racecar" and "hello".',
    starterCode: 'def is_palindrome(s):\n    pass\n\nprint(is_palindrome("racecar"))\nprint(is_palindrome("hello"))\n',
    checkFunction: (code, result) => result.output.includes('True') && result.output.includes('False'),
    xpReward: 25
  },
  {
    id: 'py-sum-list', title: 'Sum a List', difficulty: 'easy', language: 'python',
    description: 'Write sum_list(nums) that returns the sum of all numbers in a list. Print sum_list([1,2,3,4,5]).',
    starterCode: 'def sum_list(nums):\n    pass\n\nprint(sum_list([1, 2, 3, 4, 5]))\n',
    checkFunction: (code, result) => result.output.trim() === '15',
    xpReward: 20
  },
  {
    id: 'py-fibonacci', title: 'Fibonacci Sequence', difficulty: 'medium', language: 'python',
    description: 'Print the first 10 Fibonacci numbers (0, 1, 1, 2, 3, 5, 8, 13, 21, 34).',
    starterCode: '# Print first 10 Fibonacci numbers\n',
    checkFunction: (code, result) => result.output.includes('34') && result.output.includes('0'),
    xpReward: 35
  },
  {
    id: 'py-count-vowels', title: 'Count Vowels', difficulty: 'easy', language: 'python',
    description: 'Write count_vowels(s) that counts vowels in a string. Print count_vowels("Hello World").',
    starterCode: 'def count_vowels(s):\n    pass\n\nprint(count_vowels("Hello World"))\n',
    checkFunction: (code, result) => result.output.trim() === '3',
    xpReward: 20
  },
  {
    id: 'py-factorial', title: 'Factorial', difficulty: 'medium', language: 'python',
    description: 'Write factorial(n) that returns n! recursively. Print factorial(6).',
    starterCode: 'def factorial(n):\n    pass\n\nprint(factorial(6))\n',
    checkFunction: (code, result) => result.output.trim() === '720',
    xpReward: 30
  },
  {
    id: 'py-list-comp', title: 'List Comprehension', difficulty: 'medium', language: 'python',
    description: 'Use a list comprehension to create a list of squares of even numbers from 1-10. Print it.',
    starterCode: '# Use list comprehension\n',
    checkFunction: (code, result) => code.includes('[') && result.output.includes('4') && result.output.includes('100'),
    xpReward: 30
  },
  {
    id: 'py-dict-count', title: 'Word Counter', difficulty: 'medium', language: 'python',
    description: 'Count how many times each word appears in "the cat sat on the mat the cat". Print the dict.',
    starterCode: 'text = "the cat sat on the mat the cat"\n# Count word frequencies\n',
    checkFunction: (code, result) => result.output.includes('the') && result.output.includes('3'),
    xpReward: 35
  },
  {
    id: 'py-prime', title: 'Prime Numbers', difficulty: 'medium', language: 'python',
    description: 'Print all prime numbers between 1 and 50.',
    starterCode: '# Print primes from 1 to 50\n',
    checkFunction: (code, result) => result.output.includes('47') && result.output.includes('2'),
    xpReward: 35
  },
  {
    id: 'py-class', title: 'Simple Class', difficulty: 'hard', language: 'python',
    description: 'Create a class Rectangle with width and height. Add an area() method. Print area of 5x3 rectangle.',
    starterCode: 'class Rectangle:\n    pass\n\nr = Rectangle(5, 3)\nprint(r.area())\n',
    checkFunction: (code, result) => result.output.trim() === '15',
    xpReward: 45
  }
];

// ─── Lua Challenges ───────────────────────────────────────────────────────────
const LuaChallenges = [
  {
    id: 'lua-hello', title: 'Lua Hello World', difficulty: 'easy', language: 'lua',
    description: 'Print "Hello, Lua!" using Lua.',
    starterCode: '-- Print Hello, Lua!\n',
    checkFunction: (code, result) => result.output.includes('Hello, Lua!'),
    xpReward: 10
  },
  {
    id: 'lua-variables', title: 'Lua Variables', difficulty: 'easy', language: 'lua',
    description: 'Create a variable mango = 5 and print it, then create name = "Lua" and print "Hello, " .. name.',
    starterCode: '-- Create variables and print them\n',
    checkFunction: (code, result) => result.output.includes('5') && result.output.includes('Hello, Lua'),
    xpReward: 15
  },
  {
    id: 'lua-sum', title: 'Sum 1 to N', difficulty: 'easy', language: 'lua',
    description: 'Write a function sum(n) that returns the sum of 1 to n. Print sum(10).',
    starterCode: 'function sum(n)\n  -- your code\nend\nprint(sum(10))\n',
    checkFunction: (code, result) => result.output.trim() === '55',
    xpReward: 20
  },
  {
    id: 'lua-fizzbuzz', title: 'Lua FizzBuzz', difficulty: 'easy', language: 'lua',
    description: 'Print numbers 1-15. Multiples of 3: "Fizz", multiples of 5: "Buzz", both: "FizzBuzz".',
    starterCode: 'for i = 1, 15 do\n  -- your code\nend\n',
    checkFunction: (code, result) => result.output.includes('Fizz') && result.output.includes('Buzz'),
    xpReward: 25
  },
  {
    id: 'lua-table', title: 'Lua Table Operations', difficulty: 'medium', language: 'lua',
    description: 'Create a table of 5 fruits, add "mango" to it, then print all items using ipairs.',
    starterCode: 'fruits = {"apple", "banana", "cherry", "date", "elderberry"}\n-- Add mango and print all\n',
    checkFunction: (code, result) => result.output.includes('mango') && code.includes('ipairs'),
    xpReward: 30
  },
  {
    id: 'lua-reverse', title: 'Reverse a String in Lua', difficulty: 'medium', language: 'lua',
    description: 'Write a function reverse(s) that reverses a string. Print reverse("hello").',
    starterCode: 'function reverse(s)\n  -- your code\nend\nprint(reverse("hello"))\n',
    checkFunction: (code, result) => result.output.trim() === 'olleh',
    xpReward: 30
  },
  {
    id: 'lua-factorial', title: 'Lua Factorial', difficulty: 'medium', language: 'lua',
    description: 'Write a recursive factorial(n) function. Print factorial(5).',
    starterCode: 'function factorial(n)\n  -- your code\nend\nprint(factorial(5))\n',
    checkFunction: (code, result) => result.output.trim() === '120',
    xpReward: 35
  },
  {
    id: 'lua-class', title: 'Lua OOP with Tables', difficulty: 'hard', language: 'lua',
    description: 'Create a "Dog" table with a name field and a bark() method that prints "Woof! I am [name]". Create a dog and call bark().',
    starterCode: 'Dog = {}\nDog.__index = Dog\n\nfunction Dog.new(name)\n  -- your code\nend\n\nfunction Dog:bark()\n  -- your code\nend\n\nlocal d = Dog.new("Rex")\nd:bark()\n',
    checkFunction: (code, result) => result.output.includes('Rex'),
    xpReward: 50
  }
];

// ─── JavaScript Extra Challenges ─────────────────────────────────────────────
const JSExtraChallenges = [
  {
    id: 'js-closure', title: 'Counter Closure', difficulty: 'medium', language: 'javascript',
    description: 'Create a makeCounter() function that returns a function. Each call to the returned function increments and returns a count. Log the first 3 calls.',
    starterCode: 'function makeCounter() {\n  // your code\n}\n\nconst count = makeCounter();\nconsole.log(count());\nconsole.log(count());\nconsole.log(count());\n',
    checkFunction: (code, result) => result.output.includes('1') && result.output.includes('2') && result.output.includes('3'),
    xpReward: 35
  },
  {
    id: 'js-flatten', title: 'Flatten Array', difficulty: 'medium', language: 'javascript',
    description: 'Flatten [[1,2],[3,4],[5,6]] into a single array and log it.',
    starterCode: 'const nested = [[1,2],[3,4],[5,6]];\n// Flatten it\n',
    checkFunction: (code, result) => result.output.includes('1') && result.output.includes('6'),
    xpReward: 30
  },
  {
    id: 'js-debounce', title: 'Simple Debounce', difficulty: 'hard', language: 'javascript',
    description: 'Write a debounce(fn, delay) function that delays calling fn until delay ms after the last call.',
    starterCode: 'function debounce(fn, delay) {\n  // your code\n}\n\nconst log = debounce(() => console.log("called"), 100);\nlog(); log(); log();\n',
    checkFunction: (code) => code.includes('setTimeout') && code.includes('clearTimeout'),
    xpReward: 50
  },
  {
    id: 'js-promise-chain', title: 'Promise Chain', difficulty: 'hard', language: 'javascript',
    description: 'Create a chain of 3 promises that each add 10 to a value starting at 0. Log the final result (30).',
    starterCode: '// Chain 3 promises, each adding 10\n',
    checkFunction: (code, result) => code.includes('Promise') && result.output.includes('30'),
    xpReward: 45
  },
  {
    id: 'js-group-by', title: 'Group By', difficulty: 'medium', language: 'javascript',
    description: 'Group [{name:"Alice",dept:"Eng"},{name:"Bob",dept:"HR"},{name:"Carol",dept:"Eng"}] by dept and log the result.',
    starterCode: 'const people = [{name:"Alice",dept:"Eng"},{name:"Bob",dept:"HR"},{name:"Carol",dept:"Eng"}];\n// Group by dept\n',
    checkFunction: (code, result) => result.output.includes('Eng') && result.output.includes('HR'),
    xpReward: 40
  }
];

// Merge all new challenges into ChallengesList
if (typeof ChallengesList !== 'undefined') {
  ChallengesList.push(...PythonChallenges, ...LuaChallenges, ...JSExtraChallenges);
}
