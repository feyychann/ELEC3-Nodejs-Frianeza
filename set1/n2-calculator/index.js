// Name: Maribel Frianeza
// Section: IV-BSIT B
// Activity: N2 - Modular Calculator
// Date: (lagyan)

const path = require("path"); // built-in module
const os = require("os");     // built-in module
const operations = require("./operations");
const { formatResult, formatError } = require("./formatter");

const script = path.basename(__filename);
const usage =
  `Usage: node ${script} <operation> <number> <number> [...]\n` +
  `Operations: add, subtract, multiply, divide, average\n` +
  `Example: node ${script} add 12 8`;

// process.argv: [0] node path, [1] script path, [2...] user arguments
const [operation, ...rawNumbers] = process.argv.slice(2);

if (!operation) {
  console.log(usage);
  process.exit(1);
}

if (typeof operations[operation] !== "function") {
  console.error(formatError(`Unknown operation "${operation}".`) + os.EOL + usage);
  process.exit(1);
}

const numbers = rawNumbers.map(Number);

if (numbers.length === 0 || numbers.some(Number.isNaN)) {
  console.error(formatError("Please provide valid numbers.") + os.EOL + usage);
  process.exit(1);
}

if (operation !== "average" && numbers.length !== 2) {
  console.error(formatError(`"${operation}" needs exactly two numbers.`));
  process.exit(1);
}

try {
  const result =
    operation === "average"
      ? operations.average(numbers)
      : operations[operation](numbers[0], numbers[1]);
  console.log(formatResult(operation, numbers, result));
} catch (err) {
  console.error(formatError(err.message));
  process.exit(1);
}

