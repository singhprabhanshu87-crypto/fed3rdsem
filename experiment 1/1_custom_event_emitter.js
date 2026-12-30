const EventEmitter = require('events');

// 1. Create a custom EventEmitter that triggers "greet" or "exit"
class CustomEmitter extends EventEmitter {}

const myEmitter = new CustomEmitter();

myEmitter.on('greet', (name) => {
  console.log(`Hello, ${name}! Welcome to Node.js EventEmitter.`);
});

myEmitter.on('exit', (code = 0) => {
  console.log(`Exiting application with status code: ${code}`);
});

// Trigger events
myEmitter.emit('greet', 'Student');
myEmitter.emit('exit', 0);
