// 3. Visualize the event loop using setTimeout, setImmediate, and process.nextTick

console.log('1. Start (synchronous)');

setTimeout(() => {
  console.log('5. setTimeout (0ms) - Timers phase');
}, 0);

setImmediate(() => {
  console.log('6. setImmediate - Check phase');
});

process.nextTick(() => {
  console.log('3. process.nextTick - runs right after current operation, before Promises');
});

Promise.resolve().then(() => {
  console.log('4. Promise.then - Microtask queue');
});

console.log('2. End (synchronous)');
