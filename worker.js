const {parentPort} = require('worker_threads');
let count=0;
for(let i=0;i<50000000000000000000000;i++){
    count+=i;
}
parentPort.postMessage(count);