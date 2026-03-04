const http = require('node:http');
const port = 8080;

const server = http.createServer((req, res) => {
    console.log(req.method, req.url, new Date().toISOString());
    const { method, url } = req;
    const { pathname, searchParams } = new URL(url, 'http://localhost:8080');

    if (method === 'GET' && url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Welcome to this endpoint!');
        return;
    }

    if (method === 'GET' && url === '/api/joke') {
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ setup: 'Why did the chicken cross the road?', punchline: 'To get to the other side.' }));
        return;
    }

    if (method === 'GET' && pathname === '/api/rollDie') {
        let quantity = parseInt(searchParams.get('quantity'));

        if (isNaN(quantity) || quantity < 1) {
            quantity = 1;
        }

        const rolls = [];

        for (let i = 0; i < quantity; i++) {
            rolls.push(Math.floor(Math.random() * 6 + 1));
        }

        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ rolls }));
        return;
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(port, () => {
    console.log(`Listening on http://localhost:${port}`);
})