# Experiment 01: Node.js Events & Event Loop

## Objective
- Create a custom `EventEmitter` class.
- Trigger and handle custom events such as `"green"` and `"exit"`.
- Demonstrate `on()`, `once()`, and `off()` listener behavior.
- Demonstrate the Node.js Event Loop execution order using `process.nextTick`, `Promise`, `setTimeout`, and `setImmediate`.

## Project Structure
```text
Experiment-01/
├── .env
├── index.js
├── package.json
└── README.md
```

## How to Run
```powershell
cd Experiment-01
npm start
```

## Sample Input
No external user input required. Configuration is read from `.env`:
```env
APP_NAME=NodeEventsDemo
SIGNAL_DELAY_MS=100
```

## Expected Output
```text
====================================================
Experiment 1: NodeEventsDemo
====================================================
[Listener - once] Traffic signal controller initialized.

[Emitter] Changing signal at Main Campus Gate to: GREEN
[Listener - green] GO! Main Campus Gate is GREEN for 30s (at ...)

[Emitter] Changing signal at Main Campus Gate to: YELLOW
[Listener - yellow] SLOW DOWN! Main Campus Gate is YELLOW for 5s.

[Info] Removed "green" listener. Emitting "green" again:

[Emitter] Changing signal at Main Campus Gate to: GREEN

----------------------------------------------------
Demonstrating Node.js Event Loop Execution Order
----------------------------------------------------
1. [Sync] Start of Event Loop demo
2. [Sync] End of synchronous script
3. [process.nextTick] Highest-priority microtask before I/O & timers
4. [Promise.then] Microtask executed after nextTick
5. [setTimeout 0ms] Executed in Timers phase
6. [setImmediate] Executed in Check phase

[Emitter] Triggering "exit" event...
[Listener - exit] System shutting down. Reason: All Event Loop demonstrations completed successfully.
```
