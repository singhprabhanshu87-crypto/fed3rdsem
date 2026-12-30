const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'sample.txt');

// CREATE
fs.writeFileSync(filePath, 'Hello! This is the initial file content.\n', 'utf8');
console.log('CREATE: File created and initial content written.');

// READ
const initialData = fs.readFileSync(filePath, 'utf8');
console.log('READ:\n' + initialData);

// UPDATE (append)
fs.appendFileSync(filePath, 'Appended line: File updated using fs module.\n', 'utf8');
console.log('UPDATE: Content appended to file.');

// READ after update
const updatedData = fs.readFileSync(filePath, 'utf8');
console.log('READ (after update):\n' + updatedData);

// DELETE
fs.unlinkSync(filePath);
console.log('DELETE: File deleted successfully.');
