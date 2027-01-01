const EventEmitter = require('events');
const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const [key, ...rest] = trimmed.split('=');
    if (key && !process.env[key]) {
      process.env[key] = rest.join('=').trim();
    }
  }
}

class TrafficSignalEmitter extends EventEmitter {
  constructor(intersectionName) {
    super();
    this.intersectionName = intersectionName;
  }

  changeSignal(color, durationSec) {
    console.log(`\n[Emitter] Changing signal at ${this.intersectionName} to: ${color.toUpperCase()}`);
    this.emit(color, {
      intersection: this.intersectionName,
      color,
      durationSec,
      timestamp: new Date().toISOString(),
    });
  }

  shutdown(reason) {
    console.log('\n[Emitter] Triggering "exit" event...');
    this.emit('exit', reason);
  }
}

console.log('====================================================');
console.log(`Experiment 1: ${process.env.APP_NAME || 'NodeEventsDemo'}`);
console.log('====================================================');

const signal = new TrafficSignalEmitter('Main Campus Gate');

signal.once('init', () => {
  console.log('[Listener - once] Traffic signal controller initialized.');
});

const onGreen = (data) => {
  console.log(
    `[Listener - green] GO! ${data.intersection} is ${data.color.toUpperCase()} for ${data.durationSec}s (at ${data.timestamp})`
  );
};
signal.on('green', onGreen);

signal.on('yellow', (data) => {
  console.log(`[Listener - yellow] SLOW DOWN! ${data.intersection} is YELLOW for ${data.durationSec}s.`);
});

signal.on('exit', (reason) => {
  console.log(`[Listener - exit] System shutting down. Reason: ${reason}`);
});

signal.emit('init');
signal.emit('init');

signal.changeSignal('green', 30);
signal.changeSignal('yellow', 5);

signal.off('green', onGreen);
console.log('\n[Info] Removed "green" listener. Emitting "green" again:');
signal.changeSignal('green', 25);

console.log('\n----------------------------------------------------');
console.log('Demonstrating Node.js Event Loop Execution Order');
console.log('----------------------------------------------------');

console.log('1. [Sync] Start of Event Loop demo');

setTimeout(() => {
  console.log('5. [setTimeout 0ms] Executed in Timers phase');
}, 0);

setImmediate(() => {
  console.log('6. [setImmediate] Executed in Check phase');
});

Promise.resolve().then(() => {
  console.log('4. [Promise.then] Microtask executed after nextTick');
});

process.nextTick(() => {
  console.log('3. [process.nextTick] Highest-priority microtask before I/O & timers');
});

console.log('2. [Sync] End of synchronous script');

const delay = Number(process.env.SIGNAL_DELAY_MS) || 100;
setTimeout(() => {
  signal.shutdown('All Event Loop demonstrations completed successfully.');
}, delay);
