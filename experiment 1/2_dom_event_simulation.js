const EventEmitter = require('events');

// 2. Simulate DOM-like event handling in Node.js using events
class MockElement extends EventEmitter {
  constructor(tagName, id) {
    super();
    this.tagName = tagName;
    this.id = id;
  }

  addEventListener(eventName, listener) {
    this.on(eventName, listener);
  }

  removeEventListener(eventName, listener) {
    this.off(eventName, listener);
  }

  dispatchEvent(eventName, eventData = {}) {
    const event = {
      type: eventName,
      target: { tagName: this.tagName, id: this.id },
      ...eventData,
      timestamp: new Date().toISOString(),
    };
    this.emit(eventName, event);
  }
}

const button = new MockElement('button', 'submit-btn');

const onClick = (e) => {
  console.log(`[${e.type}] triggered on <${e.target.tagName} id="${e.target.id}"> at ${e.timestamp}`);
  console.log('Event details:', e.message);
};

button.addEventListener('click', onClick);
button.addEventListener('mouseover', (e) => {
  console.log(`[${e.type}] Mouse hovered over #${e.target.id}`);
});

// Simulate user interactions
button.dispatchEvent('mouseover');
button.dispatchEvent('click', { message: 'Form submitted successfully!' });

// Remove listener and trigger again
button.removeEventListener('click', onClick);
console.log('After removing click listener:');
button.dispatchEvent('click', { message: 'This will not be logged.' });
