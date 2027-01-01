# Experiment 01: Node.js EventEmitter & Event Loop

## Aim
To create a custom `EventEmitter` in Node.js, trigger and handle custom events (`green`, `yellow`, `exit`), and demonstrate the Node.js Event Loop execution order using `process.nextTick`, `Promise`, `setTimeout`, and `setImmediate`.

## Requirements
- Visual Studio Code
- Node.js & npm
- Built-in `events`, `fs`, and `path` modules

## Procedure
1. Create a class `TrafficSignalEmitter` extending `EventEmitter`.
2. Register event listeners using `.once()`, `.on()`, and remove a listener using `.off()`.
3. Emit custom events (`init`, `green`, `yellow`, `exit`).
4. Schedule asynchronous callbacks using `process.nextTick`, `Promise.resolve().then`, `setTimeout(..., 0)`, and `setImmediate` to observe Event Loop priority.

## Execution Commands
```powershell
cd Experiment-01
npm start
```

## Sample Input
Configuration in `.env`:
```env
APP_NAME=NodeEventsDemo
SIGNAL_DELAY_MS=100
```

## Expected Output
```text
[Listener - once] Traffic signal controller initialized.
[Listener - green] GO! Main Campus Gate is GREEN for 30s (at ...)
[Listener - yellow] SLOW DOWN! Main Campus Gate is YELLOW for 5s.
1. [Sync] Start of Event Loop demo
2. [Sync] End of synchronous script
3. [process.nextTick] Highest-priority microtask before I/O & timers
4. [Promise.then] Microtask executed after nextTick
5. [setTimeout 0ms] Executed in Timers phase
6. [setImmediate] Executed in Check phase
[Listener - exit] System shutting down. Reason: All Event Loop demonstrations completed successfully.
```

## Result
Successfully implemented custom event handling with `EventEmitter` and verified the Node.js Event Loop execution order.

## Short Viva Questions
1. **What is `EventEmitter` in Node.js?** A class in the `events` module used to emit named events and attach listener functions.
2. **What is the difference between `.on()` and `.once()`?** `.on()` fires every time the event is emitted; `.once()` fires only the first time and then removes itself.
3. **Which runs first: `process.nextTick()` or `setTimeout(fn, 0)`?** `process.nextTick()` runs first because microtasks execute before the Event Loop's timers phase.
