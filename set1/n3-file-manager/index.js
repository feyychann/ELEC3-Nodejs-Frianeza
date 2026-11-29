// Name: Maribel Frianeza
// Section: IV-BSIT B
// Activity: N3 - File Manager
// Date: November 29,2026

// This are the usage instructions:
//   node index.js create <filename> "<content>"
//   node index.js read   <filename>
//   node index.js update <filename> "<text to append>"
//   node index.js delete <filename>
//   node index.js list

const fs = require('fs');
const path = require('path');

// All the files will be stored in the subdirectory "files" alongside this script file.
const FILES_DIR = path.join(__dirname, 'files');

// Create the files directory if it doesn’t exist yet.
if (!fs.existsSync(FILES_DIR)) {
  fs.mkdirSync(FILES_DIR);
}

// Build the entire path of the file within the files directory.
// The path.basename() function strips off any directory components that the user can type in.
function getFilePath(fileName) {
  return path.join(FILES_DIR, path.basename(fileName));
}

function showUsage() {
  console.log('Usage:');
  console.log('  node index.js create <filename> "<content>"');
  console.log('  node index.js read   <filename>');
  console.log('  node index.js update <filename> "<text to append>"');
  console.log('  node index.js delete <filename>');
  console.log('  node index.js list');
}

function createFile(fileName, content) {
  const fullPath = getFilePath(fileName);

  if (fs.existsSync(fullPath)) {
    console.log('Error: "' + fileName + '" already exists. Use "update" to add text to it.');
    return;
  }

  fs.writeFileSync(fullPath, content);
  console.log('Created: ' + fullPath);
}

function readFile(fileName) {
  const fullPath = getFilePath(fileName);

  if (!fs.existsSync(fullPath)) {
    console.log('Error: "' + fileName + '" does not exist.');
    return;
  }

  const data = fs.readFileSync(fullPath, 'utf8');
  console.log('--- ' + path.basename(fullPath) + ' ---');
  console.log(data);
}

function updateFile(fileName, text) {
  const fullPath = getFilePath(fileName);

  if (!fs.existsSync(fullPath)) {
    console.log('Error: "' + fileName + '" does not exist. Use "create" first.');
    return;
  }

  fs.appendFileSync(fullPath, '\n' + text);
  console.log('Updated: ' + fullPath);
}

function deleteFile(fileName) {
  const fullPath = getFilePath(fileName);

  if (!fs.existsSync(fullPath)) {
    console.log('Error: "' + fileName + '" does not exist.');
    return;
  }

  fs.unlinkSync(fullPath);
  console.log('Deleted: ' + fullPath);
}

function listFiles() {
  const names = fs.readdirSync(FILES_DIR);

  if (names.length === 0) {
    console.log('The files folder is empty.');
    return;
  }

  names.forEach(function (name, index) {
    const fullPath = path.join(FILES_DIR, name);
    const content = fs.readFileSync(fullPath, 'utf8');

    console.log('File #' + (index + 1));
    console.log('  Full path : ' + fullPath);
    console.log('  File name : ' + path.basename(fullPath));
    console.log('  Extension : ' + path.extname(fullPath));
    console.log('  Contents  : ' + content);
    console.log('');
  });
}

// ---- It will read the command from the terminal ----
const args = process.argv.slice(2);
const command = args[0];
const fileName = args[1];
const text = args.slice(2).join(' ');

if (command === 'create') {
  if (!fileName || !text) {
    console.log('Usage: node index.js create <filename> "<content>"');
  } else {
    createFile(fileName, text);
  }
} else if (command === 'read') {
  if (!fileName) {
    console.log('Usage: node index.js read <filename>');
  } else {
    readFile(fileName);
  }
} else if (command === 'update') {
  if (!fileName || !text) {
    console.log('Usage: node index.js update <filename> "<text to append>"');
  } else {
    updateFile(fileName, text);
  }
} else if (command === 'delete') {
  if (!fileName) {
    console.log('Usage: node index.js delete <filename>');
  } else {
    deleteFile(fileName);
  }
} else if (command === 'list') {
  listFiles();
} else {
  showUsage();
}