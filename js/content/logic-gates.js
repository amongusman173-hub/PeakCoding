// logic-gates.js — Logic Gates course (circuit builder focused)

const LogicGatesCourse = {
  id: 'logic-gates',
  name: 'Logic Gates & Circuits',
  icon: '🔌',
  description: 'Learn digital logic by building real circuits',
  difficulty: 'intermediate',
  estimatedHours: 2,
  modules: [
    {
      id: 'logic-basics',
      name: 'Logic Basics',
      lessons: [
        {
          id: 'logic-intro', title: 'What is Digital Logic?', description: 'Binary and logic gates intro',
          exercises: [
            { type: 'multiple-choice', question: 'What are the two values in binary?',
              options: ['Yes and No', '0 and 1', 'True and False', 'All of the above'],
              correctAnswer: 3, hint: '0 and 1 represent false/true, off/on, no/yes.' },
            { type: 'multiple-choice', question: 'What is a logic gate?',
              options: ['A door in a fence', 'A circuit that performs a logical operation on binary inputs', 'A programming function', 'A type of transistor'],
              correctAnswer: 1, hint: 'Logic gates are the building blocks of digital circuits.' },
            { type: 'multiple-choice', question: 'What does a 1 represent in digital logic?',
              options: ['False / Off', 'True / On', 'Maybe', 'Error'],
              correctAnswer: 1, hint: '1 = true/on, 0 = false/off.' },
            { type: 'multiple-choice', question: 'What do we call a table showing all input/output combinations for a gate?',
              options: ['Data table', 'Truth table', 'Logic table', 'Binary table'],
              correctAnswer: 1, hint: 'Truth tables show all possible input/output states.' },
          ]
        },
        {
          id: 'logic-and', title: 'AND Gate', description: 'Build and test an AND gate circuit',
          exercises: [
            { type: 'multiple-choice', question: 'When does an AND gate output 1?',
              options: ['When any input is 1', 'When BOTH inputs are 1', 'When no inputs are 1', 'When inputs are different'],
              correctAnswer: 1, hint: 'AND requires ALL inputs to be 1.' },
            { type: 'truth-table', question: 'Fill in the truth table for an AND gate.',
              inputs: ['A', 'B'], evaluateFunction: (a, b) => a && b,
              hint: 'AND outputs 1 only when BOTH inputs are 1.' },
            { type: 'circuit-builder',
              question: 'Build it! Add 2 SWITCHes → AND gate → LIGHT. Click the switches to test: the light only turns on when BOTH switches are ON.',
              hint: 'Add 2 SWITCHes, 1 AND gate, 1 LIGHT. Click output pin then input pin to wire them.',
              checkFunction: (exported, gates, wires) => {
                return gates.some(g => g.type === 'AND') &&
                       gates.some(g => g.type === 'LIGHT' || g.type === 'OUTPUT') &&
                       gates.filter(g => g.type === 'SWITCH' || g.type === 'INPUT').length >= 2 &&
                       wires.length >= 3;
              }
            },
          ]
        },
        {
          id: 'logic-or', title: 'OR Gate', description: 'Build and test an OR gate circuit',
          exercises: [
            { type: 'multiple-choice', question: 'When does an OR gate output 1?',
              options: ['Only when both inputs are 1', 'When at least ONE input is 1', 'Never', 'When inputs are different'],
              correctAnswer: 1, hint: 'OR needs at least one 1.' },
            { type: 'truth-table', question: 'Fill in the truth table for an OR gate.',
              inputs: ['A', 'B'], evaluateFunction: (a, b) => a || b,
              hint: 'OR outputs 1 when at least one input is 1.' },
            { type: 'circuit-builder',
              question: 'Build it! Add 2 SWITCHes → OR gate → LIGHT. The light turns on when EITHER switch is ON.',
              hint: 'Add 2 SWITCHes, 1 OR gate, 1 LIGHT. Wire them up.',
              checkFunction: (exported, gates, wires) => {
                return gates.some(g => g.type === 'OR') &&
                       gates.some(g => g.type === 'LIGHT' || g.type === 'OUTPUT') &&
                       wires.length >= 3;
              }
            },
          ]
        },
        {
          id: 'logic-not', title: 'NOT Gate (Inverter)', description: 'Flip a signal with NOT',
          exercises: [
            { type: 'multiple-choice', question: 'What does a NOT gate do?',
              options: ['Adds inputs', 'Inverts the input (flips 0→1 and 1→0)', 'Multiplies inputs', 'Compares inputs'],
              correctAnswer: 1, hint: 'NOT flips 0 to 1 and 1 to 0.' },
            { type: 'multiple-choice', question: 'How many inputs does a NOT gate have?',
              options: ['0', '1', '2', '3'],
              correctAnswer: 1, hint: 'NOT only needs one input to invert.' },
            { type: 'circuit-builder',
              question: 'Build it! SWITCH → NOT gate → LIGHT. When the switch is OFF, the light should be ON!',
              hint: 'Add 1 SWITCH, 1 NOT gate, 1 LIGHT. Wire SWITCH→NOT input, NOT output→LIGHT input.',
              checkFunction: (exported, gates, wires) => {
                return gates.some(g => g.type === 'NOT') &&
                       gates.some(g => g.type === 'LIGHT' || g.type === 'OUTPUT') &&
                       wires.length >= 2;
              }
            },
          ]
        },
        {
          id: 'logic-nand', title: 'NAND Gate', description: 'NOT-AND: the universal gate',
          exercises: [
            { type: 'multiple-choice', question: 'What is a NAND gate?',
              options: ['AND gate', 'NOT gate', 'AND followed by NOT (opposite of AND)', 'OR followed by NOT'],
              correctAnswer: 2, hint: 'NAND = NOT AND.' },
            { type: 'multiple-choice', question: 'Why is NAND called a "universal gate"?',
              options: ['It works everywhere', 'You can build ANY other gate from NAND gates alone', 'It has unlimited inputs', 'It is the fastest'],
              correctAnswer: 1, hint: 'NAND can create AND, OR, NOT, and all other gates.' },
            { type: 'truth-table', question: 'Fill in the truth table for a NAND gate.',
              inputs: ['A', 'B'], evaluateFunction: (a, b) => !(a && b),
              hint: 'NAND is the opposite of AND. Only 0 when both inputs are 1.' },
            { type: 'circuit-builder',
              question: 'Build it! 2 SWITCHes → NAND gate → LIGHT. Notice it is the OPPOSITE of AND!',
              checkFunction: (exported, gates, wires) => gates.some(g => g.type === 'NAND') && wires.length >= 3
            },
          ]
        },
        {
          id: 'logic-nor', title: 'NOR Gate', description: 'NOT-OR combination',
          exercises: [
            { type: 'multiple-choice', question: 'What is a NOR gate?',
              options: ['OR gate', 'NOT gate', 'OR followed by NOT (opposite of OR)', 'AND followed by NOT'],
              correctAnswer: 2, hint: 'NOR = NOT OR.' },
            { type: 'truth-table', question: 'Fill in the truth table for a NOR gate.',
              inputs: ['A', 'B'], evaluateFunction: (a, b) => !(a || b),
              hint: 'NOR is the opposite of OR. Only 1 when both inputs are 0.' },
            { type: 'circuit-builder',
              question: 'Build it! 2 SWITCHes → NOR gate → LIGHT.',
              checkFunction: (exported, gates, wires) => gates.some(g => g.type === 'NOR') && wires.length >= 3
            },
          ]
        },
        {
          id: 'logic-xor', title: 'XOR Gate', description: 'Exclusive OR — different inputs',
          exercises: [
            { type: 'multiple-choice', question: 'When does XOR output 1?',
              options: ['When both inputs are 1', 'When inputs are the SAME', 'When inputs are DIFFERENT', 'When both inputs are 0'],
              correctAnswer: 2, hint: 'XOR = exclusive OR, outputs 1 when inputs differ.' },
            { type: 'truth-table', question: 'Fill in the truth table for an XOR gate.',
              inputs: ['A', 'B'], evaluateFunction: (a, b) => a !== b,
              hint: 'XOR outputs 1 when inputs are DIFFERENT.' },
            { type: 'circuit-builder',
              question: 'Build it! 2 SWITCHes → XOR gate → LIGHT. The light is on only when switches DIFFER.',
              checkFunction: (exported, gates, wires) => gates.some(g => g.type === 'XOR') && wires.length >= 3
            },
          ]
        },
        {
          id: 'logic-xnor', title: 'XNOR Gate', description: 'Exclusive NOR — equality gate',
          exercises: [
            { type: 'multiple-choice', question: 'When does XNOR output 1?',
              options: ['When inputs are different', 'When inputs are the SAME', 'When both are 1', 'When both are 0'],
              correctAnswer: 1, hint: 'XNOR is the opposite of XOR — outputs 1 when inputs are equal.' },
            { type: 'truth-table', question: 'Fill in the truth table for an XNOR gate.',
              inputs: ['A', 'B'], evaluateFunction: (a, b) => a === b,
              hint: 'XNOR outputs 1 when inputs are the SAME.' },
            { type: 'circuit-builder',
              question: 'Build it! 2 SWITCHes → XNOR gate → LIGHT.',
              checkFunction: (exported, gates, wires) => gates.some(g => g.type === 'XNOR') && wires.length >= 3
            },
          ]
        },
      ]
    },
    {
      id: 'logic-circuits',
      name: 'Building Circuits',
      lessons: [
        {
          id: 'logic-half-adder', title: 'Half Adder', description: 'Add two bits together',
          exercises: [
            { type: 'multiple-choice', question: 'What does a half adder do?',
              options: ['Subtracts two bits', 'Adds two single bits, producing a sum and carry', 'Multiplies two bits', 'Compares two bits'],
              correctAnswer: 1, hint: 'Half adder adds two single bits.' },
            { type: 'multiple-choice', question: 'Which gates are needed for a half adder?',
              options: ['AND and OR', 'XOR (sum) and AND (carry)', 'OR and NOT', 'NAND only'],
              correctAnswer: 1, hint: 'XOR gives the sum bit, AND gives the carry bit.' },
            { type: 'truth-table', question: 'What is the SUM output of a half adder? (XOR of A and B)',
              inputs: ['A', 'B'], evaluateFunction: (a, b) => a !== b,
              hint: 'Sum = XOR(A, B)' },
            { type: 'circuit-builder',
              question: 'Build a half adder! 2 SWITCHes → XOR gate (sum light) AND gate (carry light) → 2 LIGHTs.',
              hint: 'Both switches connect to BOTH XOR and AND. XOR output = sum light, AND output = carry light.',
              checkFunction: (exported, gates, wires) => {
                const hasXor = gates.some(g => g.type === 'XOR');
                const hasAnd = gates.some(g => g.type === 'AND');
                const lights = gates.filter(g => g.type === 'LIGHT' || g.type === 'OUTPUT').length;
                return hasXor && hasAnd && lights >= 2 && wires.length >= 4;
              }
            },
          ]
        },
        {
          id: 'logic-button-circuit', title: 'Button & Momentary Logic', description: 'Use the BUTTON component',
          exercises: [
            { type: 'multiple-choice', question: 'What is the difference between a SWITCH and a BUTTON in circuits?',
              options: ['No difference', 'SWITCH stays on/off, BUTTON is only on while held', 'BUTTON stays on/off, SWITCH is only on while held', 'They are the same'],
              correctAnswer: 1, hint: 'A button is momentary — only active while pressed.' },
            { type: 'circuit-builder',
              question: 'Build: BUTTON + SWITCH → AND gate → LIGHT. The light only turns on when BOTH the button is held AND the switch is on.',
              hint: 'Add 1 BUTTON, 1 SWITCH, 1 AND gate, 1 LIGHT. Wire both to AND inputs.',
              checkFunction: (exported, gates, wires) => {
                return gates.some(g => g.type === 'BUTTON') &&
                       gates.some(g => g.type === 'AND') &&
                       gates.some(g => g.type === 'LIGHT' || g.type === 'OUTPUT') &&
                       wires.length >= 3;
              }
            },
          ]
        },
        {
          id: 'logic-combo', title: 'Combining Gates', description: 'Chain multiple gates together',
          exercises: [
            { type: 'multiple-choice', question: 'Can you chain multiple gates together to create complex logic?',
              options: ['No', 'Yes — the output of one gate becomes the input of another', 'Only with special hardware', 'Only AND and OR can be chained'],
              correctAnswer: 1, hint: 'Complex circuits are built by chaining simple gates.' },
            { type: 'circuit-builder',
              question: 'Build: (A AND B) OR C → LIGHT. Use 3 SWITCHes, 1 AND gate, 1 OR gate, 1 LIGHT.',
              hint: 'Wire A and B into AND. Wire AND output and C into OR. Wire OR output to LIGHT.',
              checkFunction: (exported, gates, wires) => {
                return gates.some(g => g.type === 'AND') &&
                       gates.some(g => g.type === 'OR') &&
                       gates.some(g => g.type === 'LIGHT' || g.type === 'OUTPUT') &&
                       wires.length >= 5;
              }
            },
          ]
        },
        {
          id: 'logic-randomizer', title: 'Random Logic: How to Make a Randomizer', description: 'Learn how games use logic for randomness',
          exercises: [
            { type: 'multiple-choice', question: 'Can pure logic gates generate truly random numbers?',
              options: ['Yes, easily', 'No — logic gates are deterministic (same input = same output)', 'Only XOR gates can', 'Only with enough gates'],
              correctAnswer: 1, hint: 'Logic gates always produce the same output for the same input — they are deterministic.' },
            { type: 'multiple-choice', question: 'How do computers generate "random" numbers?',
              options: ['Pure randomness from logic gates', 'Pseudo-random algorithms that use a seed value', 'By asking the user', 'By measuring temperature'],
              correctAnswer: 1, hint: 'Computers use pseudo-random number generators (PRNGs) with a seed.' },
            { type: 'multiple-choice', question: 'What is a common simple pseudo-random technique using XOR?',
              options: ['XOR shift register — XOR the output back into the input', 'XOR all inputs together', 'NOT the output repeatedly', 'AND all gates together'],
              correctAnswer: 0, hint: 'An XOR shift register feeds the output back through XOR to create a sequence.' },
            { type: 'circuit-builder',
              question: 'Explore XOR feedback! Build: SWITCH A → XOR gate (with SWITCH B as second input) → LIGHT. Toggle A and B to see how XOR creates different patterns.',
              hint: 'This is the basis of XOR-based pseudo-random generators. The output changes based on both inputs.',
              checkFunction: (exported, gates, wires) => {
                return gates.some(g => g.type === 'XOR') &&
                       gates.some(g => g.type === 'LIGHT' || g.type === 'OUTPUT') &&
                       wires.length >= 3;
              }
            },
          ]
        },
      ]
    },
  ]
};
