const http = require('http');
const fs = require('fs');
const path = require('path');

// ST1 Requirement: Understanding Server and how request is handled at the server.
// Using the core `http` module to create endpoints.
const server = http.createServer((req, res) => {
    // Basic Routing Method using vanilla Node.js
    if (req.url === '/' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Welcome to the Vanilla Node.js HTTP Server! (Client Server Architecture Intro)');
    } 
    // Serving structured JSON data
    else if (req.url === '/api/info' && req.method === 'GET') {
        const info = {
            message: "This endpoint demonstrates handling requests and creating endpoints using the HTTP module.",
            advantages: ["Asynchronous", "Fast Execution", "Single Language (JS)"],
            disadvantages: ["CPU Intensive Tasks block Event Loop", "Callback Hell (historically)"]
        };
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(info));
    }
    // File Handling Module & File Dependency
    else if (req.url === '/api/users' && req.method === 'GET') {
        const dataPath = path.join(__dirname, 'users.json');
        
        // Asynchronous file reading
        fs.readFile(dataPath, 'utf8', (err, data) => {
            if (err) {
                // Handling Exceptions natively
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: "Failed to read file dependency." }));
                return;
            }
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(data);
        });
    }
    // Handling 404 Exceptions/Not Found
    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found - The requested route does not exist.');
    }
});

const PORT = 3001;

server.listen(PORT, () => {
    console.log(`Vanilla Node.js HTTP Server running on http://localhost:${PORT}`);
    console.log(`This server showcases the raw HTTP module capabilities before moving to Express.js framework.`);
});
