# Node.js Multithreading

## 1. Node.js কি Single-Threaded?

Node.js-এর JavaScript execution → Single Main Thread।

```text
Node.js Process
      │
      ▼
 Main Thread
      │
      └── JavaScript Code Execute
```

একসাথে Main Thread-এ দুইটা JavaScript code execute হয় না।

Example:

```js
console.log("A");

for (let i = 0; i < 1e9; i++) {}

console.log("B");
```

Flow:

```text
A
↓
Huge Loop
↓
B
```

Huge loop → Main Thread block।

---

## 2. Node.js কি পুরোপুরি Single-Threaded?

না।

```text
JavaScript Execution → Main Thread
I/O Handling         → OS + libuv
Background Work      → libuv Thread Pool
Multithreading       → Worker Threads
```

Node.js internally `libuv` ব্যবহার করে async operation manage করে।

---

## 3. libuv Thread Pool

Node.js-এর ভিতরে libuv Thread Pool থাকে।

Default:

```text
4 Threads
```

কিছু operation Thread Pool ব্যবহার করতে পারে:

```text
fs
crypto
dns
zlib
```

Example:

```js
const fs = require("fs");

fs.readFile("test.txt", "utf8", (err, data) => {
    console.log(data);
});

console.log("Done");
```

Flow:

```text
Main Thread
    │
    ├── fs.readFile()
    │
    ▼
libuv
    │
    ▼
Thread Pool / OS
    │
    ▼
File Read
    │
    ▼
Callback → Main Thread
```

Main Thread file read শেষ হওয়ার জন্য block হয় না।

---

## 4. Thread Pool vs Multithreading

Same না।

### Thread Pool

Node.js internally background কাজ handle করে।

### Multithreading

Developer multiple threads তৈরি করে JavaScript code parallel execute করতে পারে।

Node.js-এ explicit multithreading:

```js
worker_threads
```

---

# 5. Worker Threads

Node.js-এর `worker_threads` module দিয়ে multiple JavaScript threads চালানো যায়।

### main.js

```js
const { Worker } = require("worker_threads");

const worker = new Worker("./worker.js");

worker.on("message", (message) => {
    console.log("Worker result:", message);
});

console.log("Main thread running");
```

### worker.js

```js
const { parentPort } = require("worker_threads");

let result = 0;

for (let i = 0; i < 1e9; i++) {
    result += i;
}

parentPort.postMessage(result);
```

Flow:

```text
Main Thread
    │
    ├── Worker Create
    │
    ▼
Worker Thread
    │
    ├── Heavy Calculation
    │
    ▼
Main Thread
    │
    └── Result Receive
```

Worker Thread → parallel JavaScript execution।

---

# 6. Worker Thread কেন দরকার?

CPU-heavy কাজ Main Thread-এ করলে Event Loop block হয়।

Example:

```js
for (let i = 0; i < 1e10; i++) {
    // CPU Heavy Work
}
```

Problem:

```text
Request 1
   ↓
CPU Heavy Task
   ↓
Main Thread Blocked
   ↓
Request 2 Waiting
Request 3 Waiting
Request 4 Waiting
```

Worker ব্যবহার করলে:

```text
Main Thread
   │
   ├── Request 1
   ├── Request 2
   ├── Request 3
   │
   └── Worker Thread
           │
           └── CPU Heavy Task
```

Main Thread free থাকে।

---

# 7. I/O-Bound vs CPU-Bound

## I/O-Bound

Node.js-এর জন্য ভালো:

```text
DB Query
File Read
API Request
Network Request
```

কারণ CPU continuously busy থাকে না।

## CPU-Bound

Worker Threads useful:

```text
Huge Calculation
Image Processing
Video Processing
Encryption
Machine Learning Calculation
Large Data Processing
```

---

# 8. Concurrency

এক thread multiple কাজ manage করে।

```text
Main Thread

Task A → Waiting
Task B → Execute
Task C → Waiting
Task A → Resume
Task B → Waiting
```

Node.js async architecture-এর বড় শক্তি → Concurrency।

---

# 9. Parallelism

Multiple threads একই সময়ে কাজ করে।

```text
Thread 1 → Task A
Thread 2 → Task B
Thread 3 → Task C
```

Worker Threads → Parallelism দিতে পারে।

---

# 10. Concurrency vs Parallelism

```text
Concurrency
→ Multiple tasks managed by one thread

Parallelism
→ Multiple tasks executed simultaneously by multiple threads
```

সহজভাবে:

```text
Concurrency → অনেক কাজ manage
Parallelism → অনেক কাজ একই সময়ে execute
```

---

# 11. Event Loop

Node.js architecture:

```text
              Node.js
                 │
        ┌────────┴────────┐
        │                 │
   Main Thread          libuv
        │                 │
    Event Loop       Thread Pool
        │                 │
    JS Execution     Background Work
        │
        ▼
    Callbacks
```

Example:

```js
console.log("Start");

setTimeout(() => {
    console.log("Timer");
}, 0);

console.log("End");
```

Output:

```text
Start
End
Timer
```

Timer callback → পরে Event Loop-এর মাধ্যমে execute হয়।

---

# 12. Worker Threads vs Cluster

## Worker Threads

এক Process-এর ভিতরে multiple Threads।

```text
Process
├── Main Thread
├── Worker Thread
├── Worker Thread
└── Worker Thread
```

Best:

```text
CPU-heavy JavaScript tasks
```

## Cluster

Multiple Node.js Processes তৈরি করে।

```text
Master
├── Process 1
├── Process 2
├── Process 3
└── Process 4
```

প্রতিটা Process-এর আলাদা memory থাকে।

Best:

```text
Server Scaling
Multiple CPU Cores
High Request Load
```

---

# 13. Shared Memory

Worker Threads-এর মধ্যে সাধারণত message পাঠানো হয়।

Main Thread:

```js
worker.postMessage(data);
```

Worker:

```js
parentPort.on("message", (data) => {
    console.log(data);
});
```

Shared memory:

```js
SharedArrayBuffer
```

Synchronization:

```js
Atomics
```

---

# 14. Complete Node.js Thread Architecture

```text
Node.js
│
├── Main Thread
│   ├── JavaScript
│   └── Event Loop
│
├── libuv
│   └── Thread Pool
│       ├── Thread
│       ├── Thread
│       ├── Thread
│       └── Thread
│
└── Worker Threads
    ├── Worker 1
    ├── Worker 2
    └── Worker 3
```

---

# 15. Important Concepts

| Concept           | কাজ                                  |
| ----------------- | ------------------------------------ |
| Main Thread       | JavaScript execute করে               |
| Event Loop        | Async কাজ coordinate করে             |
| libuv             | Async I/O infrastructure             |
| Thread Pool       | কিছু background operation handle করে |
| Worker Threads    | CPU-heavy JS parallel execute করে    |
| Cluster           | Multiple Node.js processes চালায়     |
| SharedArrayBuffer | Shared memory দেয়                    |
| Atomics           | Shared memory synchronization করে    |

---

# 16. Interview Answer

### Question: Is Node.js single-threaded?

### Answer:

Node.js JavaScript execution-এর জন্য defaultভাবে single main thread ব্যবহার করে। কিন্তু Node.js পুরোপুরি single-threaded না। libuv Thread Pool কিছু background operation handle করে, আর `worker_threads` module ব্যবহার করে multiple JavaScript threads চালানো যায়। CPU-intensive কাজের জন্য Worker Threads useful।

---

# 17. Quick Revision

```text
Main Thread
→ JS execute

Event Loop
→ Async task manage

libuv Thread Pool
→ Background I/O work

Worker Threads
→ CPU-heavy parallel JS

Cluster
→ Multiple Node.js Processes

Concurrency
→ Multiple tasks manage

Parallelism
→ Multiple tasks simultaneously execute
```

## Core Formula

```text
Node.js
│
├── Main Thread
├── Event Loop
├── libuv
│   └── Thread Pool
├── Worker Threads
└── Cluster
```
