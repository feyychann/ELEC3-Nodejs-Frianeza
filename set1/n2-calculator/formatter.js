const symbols = {
  add: "+",
  subtract: "-",
  multiply: "*",
  divide: "/",
};

function formatResult(operation, numbers, result) {
  // Round to avoid long decimals such as 0.30000000000000004
  const shown = Number.isInteger(result) ? result : Number(result.toFixed(4));

  if (operation === "average") {
    return `average(${numbers.join(", ")}) = ${shown}`;
  }
  return `${numbers[0]} ${symbols[operation]} ${numbers[1]} = ${shown}`;
}

function formatError(message) {
  return `Error: ${message}`;
}

module.exports = { formatResult, formatError };

