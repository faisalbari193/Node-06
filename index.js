const http = require('http');
const { Worker } = require('worker_threads');

const server = http.createServer((req, res) => {

    if (req.url === '/data') {

        const worker = new Worker('./worker.js');

        worker.on('message', (data) => {
            res.end(`blocking: ${data}`);
        });

        worker.on('error', (err) => {
            res.end(`error: ${err.message}`);
        });

    } else if (req.url === '/non-blocking') {

        res.end('non-blocking: Hello World');

    } else {

        res.end('Not Found');

    }

});

server.listen(3000, () => {
    console.log('Server running on port 3000');
});