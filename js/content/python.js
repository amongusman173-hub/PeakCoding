// python.js — Python course content

const PythonCourse = {
  id: 'python',
  name: 'Python Programming',
  icon: '🐍',
  description: 'Learn Python from basics to advanced concepts',
  difficulty: 'beginner',
  estimatedHours: 4,
  modules: [
    {
      id: 'python-basics',
      name: 'Python Basics',
      lessons: [
        {
          id: 'python-hello',
          title: 'Hello, Python!',
          description: 'Your first Python program',
          exercises: [
            {
              type: 'multiple-choice',
              question: 'What does the print() function do in Python?',
              options: [
                'Prints documents',
                'Displays output to the console',
                'Creates a new file',
                'Saves data'
              ],
              correctAnswer: 1,
              hint: 'Think about what you see when you run a Python program.'
            },
            {
              type: 'code-writing',
              question: 'Write a program that prints "Hello, World!"',
              language: 'python',
              starterCode: '# Write your code here\n',
              expectedOutput: 'Hello, World!',
              hint: 'Use the print() function with a string in quotes.'
            },
            {
              type: 'fill-blank',
              question: 'Complete the code: ___("Python is awesome!")',
              acceptedAnswers: ['print'],
              hint: 'What function displays text in Python?'
            }
          ]
        },
        {
          id: 'python-variables',
          title: 'Variables and Data Types',
          description: 'Store and work with data',
          exercises: [
            {
              type: 'multiple-choice',
              question: 'Which of these is a valid variable name in Python?',
              options: ['2cool', 'my-var', 'my_var', 'my var'],
              correctAnswer: 2,
              hint: 'Python variables can contain letters, numbers, and underscores, but cannot start with a number or contain spaces/hyphens.'
            },
            {
              type: 'code-writing',
              question: 'Create a variable called "age" with value 25, then print it',
              language: 'python',
              starterCode: '# Create and print the age variable\n',
              checkFunction: (code, result) => {
                return code.includes('age') && code.includes('25') && result.output.includes('25');
              },
              hint: 'Use age = 25, then print(age)'
            },
            {
              type: 'output-prediction',
              question: 'What will this code output?',
              code: 'x = 10\ny = 20\nprint(x + y)',
              expectedOutput: '30',
              hint: 'Add the two numbers together.'
            }
          ]
        },
        {
          id: 'python-strings',
          title: 'Working with Strings',
          description: 'Text manipulation in Python',
          exercises: [
            {
              type: 'multiple-choice',
              question: 'How do you create a string in Python?',
              options: [
                'Using square brackets []',
                'Using quotes "" or \'\'',
                'Using parentheses ()',
                'Using curly braces {}'
              ],
              correctAnswer: 1,
              hint: 'Strings are text enclosed in quotation marks.'
            },
            {
              type: 'code-writing',
              question: 'Create a variable "name" with your name and print "Hello, [name]!"',
              language: 'python',
              starterCode: 'name = ""\n# Print the greeting\n',
              checkFunction: (code, result) => {
                return code.includes('name') && result.output.includes('Hello,');
              },
              hint: 'Use string concatenation or f-strings: f"Hello, {name}!"'
            }
          ]
        },
        {
          id: 'python-numbers',
          title: 'Numbers and Math',
          description: 'Arithmetic operations',
          exercises: [
            {
              type: 'output-prediction',
              question: 'What will this code output?',
              code: 'print(10 / 3)',
              expectedOutput: '3.3333333333333335',
              hint: 'Division in Python 3 always returns a float.'
            },
            {
              type: 'code-writing',
              question: 'Calculate the area of a rectangle with width 5 and height 8',
              language: 'python',
              starterCode: 'width = 5\nheight = 8\n# Calculate and print area\n',
              expectedOutput: '40',
              hint: 'Area = width * height'
            }
          ]
        },
        {
          id: 'python-input',
          title: 'User Input',
          description: 'Getting input from users',
          exercises: [
            {
              type: 'multiple-choice',
              question: 'Which function is used to get user input in Python?',
              options: ['get()', 'input()', 'read()', 'scan()'],
              correctAnswer: 1,
              hint: 'It\'s a built-in function that reads from the console.'
            },
            {
              type: 'fill-blank',
              question: 'Complete: name = ___(\"Enter your name: \")',
              acceptedAnswers: ['input'],
              hint: 'What function reads user input?'
            },
            {
              type: 'code-writing',
              question: 'Ask the user for their age and print "You are X years old"',
              language: 'python',
              starterCode: '# Ask for age and print message\n',
              checkFunction: (code, result) => {
                return code.includes('input') && code.includes('age');
              },
              hint: 'age = input("Enter your age: ") then print with the age'
            }
          ]
        },
        {
          id: 'python-type-conversion',
          title: 'Type Conversion',
          description: 'Converting between data types',
          exercises: [
            {
              type: 'multiple-choice',
              question: 'How do you convert a string to an integer in Python?',
              options: ['integer("5")', 'int("5")', 'to_int("5")', 'convert("5")'],
              correctAnswer: 1,
              hint: 'Python has built-in functions for type conversion.'
            },
            {
              type: 'code-writing',
              question: 'Convert the string "42" to an integer and add 8 to it',
              language: 'python',
              starterCode: 'text = "42"\n# Convert and add 8\n',
              expectedOutput: '50',
              hint: 'Use int() to convert, then add 8'
            },
            {
              type: 'output-prediction',
              question: 'What will this code output?',
              code: 'x = "10"\ny = "20"\nprint(int(x) + int(y))',
              expectedOutput: '30',
              hint: 'Convert strings to integers before adding.'
            }
          ]
        },
        {
          id: 'python-booleans',
          title: 'Boolean Values',
          description: 'Working with True and False',
          exercises: [
            {
              type: 'multiple-choice',
              question: 'What are the two boolean values in Python?',
              options: ['true, false', 'True, False', '1, 0', 'yes, no'],
              correctAnswer: 1,
              hint: 'Python boolean values are capitalized.'
            },
            {
              type: 'code-writing',
              question: 'Create variables for "is_sunny" (True) and "is_raining" (False)',
              language: 'python',
              starterCode: '# Create boolean variables\n\nprint(is_sunny, is_raining)',
              checkFunction: (code, result) => {
                return result.output.includes('True') && result.output.includes('False');
              },
              hint: 'is_sunny = True and is_raining = False'
            },
            {
              type: 'output-prediction',
              question: 'What will this output?',
              code: 'print(5 > 3)\nprint(2 > 10)',
              expectedOutput: 'True\nFalse',
              hint: 'Comparison operators return boolean values.'
            }
          ]
        },
        {
          id: 'python-operators',
          title: 'Comparison Operators',
          description: 'Comparing values',
          exercises: [
            {
              type: 'multiple-choice',
              question: 'Which operator checks if two values are equal?',
              options: ['=', '==', '===', 'equals'],
              correctAnswer: 1,
              hint: 'Single = is for assignment, double == is for comparison.'
            },
            {
              type: 'code-writing',
              question: 'Check if 15 is greater than or equal to 10',
              language: 'python',
              starterCode: '# Check if 15 >= 10\nresult = \nprint(result)',
              expectedOutput: 'True',
              hint: 'Use the >= operator'
            },
            {
              type: 'fill-blank',
              question: 'Complete: print(7 ___ 5)  # Should print True',
              acceptedAnswers: ['>', '>=', '!='],
              hint: 'What operator makes 7 compared to 5 return True?'
            }
          ]
        }
      ]
    },
    {
      id: 'python-control-flow',
      name: 'Control Flow',
      lessons: [
        {
          id: 'python-if',
          title: 'If Statements',
          description: 'Making decisions in code',
          exercises: [
            {
              type: 'code-writing',
              question: 'Write code that prints "Adult" if age >= 18, else "Minor"',
              language: 'python',
              starterCode: 'age = 20\n# Write your if statement\n',
              checkFunction: (code, result) => {
                return code.includes('if') && (result.output.includes('Adult') || result.output.includes('Minor'));
              },
              hint: 'Use if age >= 18: print("Adult") else: print("Minor")'
            },
            {
              type: 'output-prediction',
              question: 'What will this output?',
              code: 'x = 15\nif x > 10:\n    print("Big")\nelse:\n    print("Small")',
              expectedOutput: 'Big',
              hint: '15 is greater than 10.'
            }
          ]
        },
        {
          id: 'python-while',
          title: 'While Loops',
          description: 'Loops with conditions',
          exercises: [
            {
              type: 'code-writing',
              question: 'Use a while loop to print numbers from 1 to 3',
              language: 'python',
              starterCode: 'i = 1\n# Write your while loop\n',
              checkFunction: (code, result) => {
                return code.includes('while') && result.output.includes('1') && result.output.includes('3');
              },
              hint: 'while i <= 3: print(i) i += 1'
            },
            {
              type: 'multiple-choice',
              question: 'What happens if you forget to update the loop variable in a while loop?',
              options: ['The loop runs once', 'The loop never runs', 'Infinite loop', 'Syntax error'],
              correctAnswer: 2,
              hint: 'Without updating the condition, the loop never stops.'
            },
            {
              type: 'code-writing',
              question: 'Count down from 5 to 1 using a while loop',
              language: 'python',
              starterCode: 'count = 5\n# Write countdown loop\n',
              checkFunction: (code, result) => {
                return result.output.includes('5') && result.output.includes('1') && code.includes('while');
              },
              hint: 'while count >= 1: print(count) count -= 1'
            }
          ]
        },
        {
          id: 'python-nested-loops',
          title: 'Nested Loops',
          description: 'Loops inside loops',
          exercises: [
            {
              type: 'code-writing',
              question: 'Create a multiplication table for 2 (2x1, 2x2, 2x3, 2x4, 2x5)',
              language: 'python',
              starterCode: '# Create multiplication table for 2\n',
              checkFunction: (code, result) => {
                return result.output.includes('2') && result.output.includes('4') && result.output.includes('10');
              },
              hint: 'for i in range(1, 6): print(f"2 x {i} = {2 * i}")'
            },
            {
              type: 'code-writing',
              question: 'Print a 3x3 grid of stars (*)',
              language: 'python',
              starterCode: '# Print 3x3 star grid\n',
              checkFunction: (code, result) => {
                return code.includes('for') && result.output.includes('*');
              },
              hint: 'Use nested for loops: for row in range(3): for col in range(3): print("*", end="") print()'
            }
          ]
        }
      ]
    },
    {
      id: 'python-functions',
      name: 'Functions',
      lessons: [
        {
          id: 'python-function-parameters',
          title: 'Function Parameters',
          description: 'Functions with multiple parameters',
          exercises: [
            {
              type: 'code-writing',
              question: 'Create a function that calculates the area of a rectangle',
              language: 'python',
              starterCode: 'def rectangle_area(width, height):\n    # Calculate and return area\n    pass\n\nprint(rectangle_area(5, 3))',
              expectedOutput: '15',
              hint: 'return width * height'
            },
            {
              type: 'code-writing',
              question: 'Create a function with a default parameter value',
              language: 'python',
              starterCode: 'def greet(name, greeting="Hello"):\n    # Return greeting message\n    pass\n\nprint(greet("Alice"))\nprint(greet("Bob", "Hi"))',
              checkFunction: (code, result) => {
                return result.output.includes('Hello Alice') && result.output.includes('Hi Bob');
              },
              hint: 'return f"{greeting} {name}"'
            }
          ]
        },
        {
          id: 'python-return-values',
          title: 'Return Values',
          description: 'Functions that return data',
          exercises: [
            {
              type: 'multiple-choice',
              question: 'What does a function return if no return statement is used?',
              options: ['0', 'Empty string', 'None', 'Error'],
              correctAnswer: 2,
              hint: 'Python functions return None by default.'
            },
            {
              type: 'code-writing',
              question: 'Create a function that returns the larger of two numbers',
              language: 'python',
              starterCode: 'def max_number(a, b):\n    # Return the larger number\n    pass\n\nprint(max_number(10, 7))',
              expectedOutput: '10',
              hint: 'Use an if statement: if a > b: return a else: return b'
            }
          ]
        }
      ]
    },
    {
      id: 'python-data-structures',
      name: 'Data Structures',
      lessons: [
        {
          id: 'python-list-methods',
          title: 'List Methods',
          description: 'Built-in list operations',
          exercises: [
            {
              type: 'code-writing',
              question: 'Add "orange" to the end of this list and print it',
              language: 'python',
              starterCode: 'fruits = ["apple", "banana"]\n# Add orange and print\n',
              checkFunction: (code, result) => {
                return code.includes('append') && result.output.includes('orange');
              },
              hint: 'fruits.append("orange") then print(fruits)'
            },
            {
              type: 'multiple-choice',
              question: 'Which method removes the last item from a list?',
              options: ['remove()', 'delete()', 'pop()', 'clear()'],
              correctAnswer: 2,
              hint: 'This method "pops" the last item off the list.'
            },
            {
              type: 'code-writing',
              question: 'Sort this list of numbers and print it',
              language: 'python',
              starterCode: 'numbers = [3, 1, 4, 1, 5]\n# Sort and print\n',
              checkFunction: (code, result) => {
                return code.includes('sort') && result.output.includes('[1, 1, 3, 4, 5]');
              },
              hint: 'numbers.sort() then print(numbers)'
            }
          ]
        },
        {
          id: 'python-list-slicing',
          title: 'List Slicing',
          description: 'Getting parts of lists',
          exercises: [
            {
              type: 'code-writing',
              question: 'Get the first 3 elements of this list',
              language: 'python',
              starterCode: 'numbers = [1, 2, 3, 4, 5, 6]\n# Get first 3 elements\nfirst_three = \nprint(first_three)',
              expectedOutput: '[1, 2, 3]',
              hint: 'Use numbers[:3]'
            },
            {
              type: 'multiple-choice',
              question: 'What does list[1:4] return?',
              options: ['Elements at index 1, 2, 3, 4', 'Elements at index 1, 2, 3', 'Elements at index 0, 1, 2, 3', 'Elements at index 2, 3, 4'],
              correctAnswer: 1,
              hint: 'Slicing includes start index but excludes end index.'
            },
            {
              type: 'code-writing',
              question: 'Get every second element from this list',
              language: 'python',
              starterCode: 'letters = ["a", "b", "c", "d", "e", "f"]\n# Get every second element\nevery_second = \nprint(every_second)',
              expectedOutput: "['a', 'c', 'e']",
              hint: 'Use letters[::2] for step of 2'
            }
          ]
        },
        {
          id: 'python-dict-methods',
          title: 'Dictionary Methods',
          description: 'Working with dictionary data',
          exercises: [
            {
              type: 'code-writing',
              question: 'Get all keys from this dictionary',
              language: 'python',
              starterCode: 'student = {"name": "Alice", "age": 20, "grade": "A"}\n# Get all keys\nkeys = \nprint(keys)',
              checkFunction: (code, result) => {
                return code.includes('keys()') && result.output.includes('name');
              },
              hint: 'Use student.keys()'
            },
            {
              type: 'multiple-choice',
              question: 'Which method returns all values from a dictionary?',
              options: ['dict.values()', 'dict.get_values()', 'dict.all()', 'dict.items()'],
              correctAnswer: 0,
              hint: 'Similar to keys() but for values.'
            },
            {
              type: 'code-writing',
              question: 'Check if "email" key exists in this dictionary',
              language: 'python',
              starterCode: 'person = {"name": "Bob", "age": 25}\n# Check if email key exists\nhas_email = \nprint(has_email)',
              expectedOutput: 'False',
              hint: 'Use "email" in person'
            }
          ]
        },
        {
          id: 'python-dict-iteration',
          title: 'Iterating Dictionaries',
          description: 'Looping through dictionaries',
          exercises: [
            {
              type: 'code-writing',
              question: 'Print all key-value pairs in this dictionary',
              language: 'python',
              starterCode: 'scores = {"Alice": 95, "Bob": 87, "Charlie": 92}\n# Print all key-value pairs\n',
              checkFunction: (code, result) => {
                return code.includes('items()') && result.output.includes('Alice') && result.output.includes('95');
              },
              hint: 'for key, value in scores.items(): print(key, value)'
            },
            {
              type: 'code-writing',
              question: 'Print only the values from this dictionary',
              language: 'python',
              starterCode: 'colors = {"red": "#FF0000", "green": "#00FF00", "blue": "#0000FF"}\n# Print only values\n',
              checkFunction: (code, result) => {
                return code.includes('values()') && result.output.includes('#FF0000');
              },
              hint: 'for value in colors.values(): print(value)'
            }
          ]
        }
      ]
    },
    {
      id: 'python-advanced',
      name: 'Advanced Python',
      lessons: [
        {
          id: 'python-list-comprehensions',
          title: 'List Comprehensions',
          description: 'Creating lists in a concise way',
          exercises: [
            {
              type: 'code-writing',
              question: 'Create a list of squares from 1 to 5 using list comprehension',
              language: 'python',
              starterCode: '# Create list of squares [1, 4, 9, 16, 25]\nsquares = \nprint(squares)',
              expectedOutput: '[1, 4, 9, 16, 25]',
              hint: 'squares = [x**2 for x in range(1, 6)]'
            },
            {
              type: 'multiple-choice',
              question: 'What is the syntax for a basic list comprehension?',
              options: [
                '[expression for item in iterable]',
                '{expression for item in iterable}',
                '(expression for item in iterable)',
                'list(expression for item in iterable)'
              ],
              correctAnswer: 0,
              hint: 'List comprehensions use square brackets.'
            },
            {
              type: 'code-writing',
              question: 'Create a list of even numbers from 0 to 10 using list comprehension',
              language: 'python',
              starterCode: '# Create list of even numbers [0, 2, 4, 6, 8, 10]\nevens = \nprint(evens)',
              expectedOutput: '[0, 2, 4, 6, 8, 10]',
              hint: 'evens = [x for x in range(11) if x % 2 == 0]'
            }
          ]
        },
        {
          id: 'python-file-handling',
          title: 'File Operations',
          description: 'Reading and writing files',
          exercises: [
            {
              type: 'multiple-choice',
              question: 'Which function is used to open a file in Python?',
              options: ['file()', 'open()', 'read()', 'load()'],
              correctAnswer: 1,
              hint: 'It\'s a built-in function for file operations.'
            },
            {
              type: 'code-writing',
              question: 'Write "Hello World" to a file called "test.txt"',
              language: 'python',
              starterCode: '# Write to file\nwith open("test.txt", "w") as file:\n    # Write content here\n    pass\nprint("File written")',
              checkFunction: (code, result) => {
                return code.includes('write') && result.output.includes('File written');
              },
              hint: 'file.write("Hello World")'
            }
          ]
        },
        {
          id: 'python-error-handling',
          title: 'Exception Handling',
          description: 'Handling errors gracefully',
          exercises: [
            {
              type: 'multiple-choice',
              question: 'Which keyword is used to catch exceptions in Python?',
              options: ['catch', 'except', 'handle', 'error'],
              correctAnswer: 1,
              hint: 'Python uses a different keyword than Java/C++.'
            },
            {
              type: 'code-writing',
              question: 'Handle division by zero error',
              language: 'python',
              starterCode: 'try:\n    result = 10 / 0\n    print(result)\n# Add exception handling\n\nprint("Program continues")',
              checkFunction: (code, result) => {
                return code.includes('except') && result.output.includes('Program continues');
              },
              hint: 'except ZeroDivisionError: print("Cannot divide by zero")'
            }
          ]
        },
        {
          id: 'python-classes-intro',
          title: 'Introduction to Classes',
          description: 'Object-oriented programming basics',
          exercises: [
            {
              type: 'code-writing',
              question: 'Create a simple Person class with name and age attributes',
              language: 'python',
              starterCode: 'class Person:\n    def __init__(self, name, age):\n        # Initialize attributes\n        pass\n\n# Create a person and print their name\np = Person("Alice", 25)\nprint(p.name)',
              expectedOutput: 'Alice',
              hint: 'self.name = name and self.age = age'
            },
            {
              type: 'multiple-choice',
              question: 'What is the __init__ method used for?',
              options: ['Deleting objects', 'Initializing objects', 'Printing objects', 'Copying objects'],
              correctAnswer: 1,
              hint: 'It\'s called when creating a new instance.'
            }
          ]
        },
        {
          id: 'python-modules',
          title: 'Modules and Imports',
          description: 'Using external code',
          exercises: [
            {
              type: 'multiple-choice',
              question: 'How do you import the math module?',
              options: ['include math', 'import math', 'use math', 'require math'],
              correctAnswer: 1,
              hint: 'Python uses the import keyword.'
            },
            {
              type: 'code-writing',
              question: 'Import math module and calculate square root of 16',
              language: 'python',
              starterCode: '# Import math module\n\n# Calculate square root of 16\nresult = \nprint(result)',
              expectedOutput: '4.0',
              hint: 'import math, then math.sqrt(16)'
            }
          ]
        }
      ]
    }
  ]
};
