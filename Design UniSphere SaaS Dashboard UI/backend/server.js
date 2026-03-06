const express = require('express');
const path = require('path');
const fs = require('fs');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable Cross-Origin Resource Sharing (CORS) for local development
app.use(cors());

// Middleware to parse incoming JSON bodies
// This corresponds to: Handling request, creating endpoints using HTTP module (Express does this cleanly)
app.use(express.json());

// ==========================================
// 1. Serving Static Files (Express static vs File stream)
// ==========================================
// Method A: Using Express framework feature `express.static()` to serve frontend dist or public folder.
// Serving the dist directory created by Vite build
const frontendDistPath = path.join(__dirname, '../Design UniSphere SaaS Dashboard UI/dist');
app.use(express.static(frontendDistPath));

// Method B: Handling static pages with file stream (Syllabus Requirement)
// This endpoint manually streams a static file to the client using `fs.createReadStream`
app.get('/api/stream-file', (req, res, next) => {
    try {
        const filePath = path.join(__dirname, 'README.md');
        const stat = fs.statSync(filePath);

        res.writeHead(200, {
            'Content-Type': 'text/plain',
            'Content-Length': stat.size
        });

        // Reading the file via a stream and piping it directly to the response object.
        const readStream = fs.createReadStream(filePath);
        
        // Handling exceptions explicitly during streams
        readStream.on('error', (err) => {
            next(err); // Passing the error to the global exception handler
        });

        readStream.pipe(res);
    } catch (error) {
        next(error);
    }
});


// ==========================================
// 2. Routing, Methods, Parameters, Response Methods
// ==========================================

// GET Request (Route method)
app.get('/api/status', (req, res) => {
    // Response method: res.json()
    res.json({ status: "Server is running smoothly using Express.js" });
});

// GET Request mapping to file reading
app.get('/api/users', (req, res, next) => {
    const dataPath = path.join(__dirname, 'users.json');
    // Using synchronous file check inside try...catch block to demonstrate exception handling
    try {
        if (!fs.existsSync(dataPath)) {
            return res.status(404).json({ error: "User file not found." }); // res.status() method
        }
        // Reading file and parsing
        const users = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
        res.json(users);
    } catch (error) {
        // Forward to the global error handler
        next(error);
    }
});

// Route Parameters: Getting specific user data by ID
app.get('/api/users/:id', (req, res, next) => {
    const userId = parseInt(req.params.id, 10);
    const dataPath = path.join(__dirname, 'users.json');

    try {
        const users = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
        const user = users.find(u => u.id === userId);

        if (user) {
            res.json(user);
        } else {
            // Using res.status combined with res.send
            res.status(404).send(`User with ID ${userId} not found.`);
        }
    } catch (error) {
        next(error);
    }
});

// POST Request: Adding a new user (Route Handlers)
app.post('/api/users', (req, res, next) => {
    const newUser = req.body;
    
    if (!newUser.name || !newUser.email) {
        return res.status(400).json({ error: "Name and email are required to create a user." });
    }

    const dataPath = path.join(__dirname, 'users.json');

    try {
        const users = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
        const newId = users.length > 0 ? users[users.length - 1].id + 1 : 1;
        newUser.id = newId;
        users.push(newUser);

        // Writing the newly modified data back using file system
        fs.writeFileSync(dataPath, JSON.stringify(users, null, 2), 'utf8');

        // Response methods
        res.status(201).json({ message: "User added successfully", user: newUser });
    } catch (error) {
        next(error);
    }
});

// PUT Request: Updating an existing user by ID (Route Handlers)
app.put('/api/users/:id', (req, res, next) => {
    const userId = parseInt(req.params.id, 10);
    const updatedData = req.body;
    const dataPath = path.join(__dirname, 'users.json');

    try {
        const users = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
        const index = users.findIndex(u => u.id === userId);

        if (index !== -1) {
            // Update user properties
            users[index] = { ...users[index], ...updatedData, id: userId };
            fs.writeFileSync(dataPath, JSON.stringify(users, null, 2), 'utf8');
            res.json({ message: "User updated successfully", user: users[index] });
        } else {
            res.status(404).json({ error: `User with ID ${userId} not found.` });
        }
    } catch (error) {
        next(error);
    }
});

// DELETE Request: Removing a user by ID (Route Handlers)
app.delete('/api/users/:id', (req, res, next) => {
    const userId = parseInt(req.params.id, 10);
    const dataPath = path.join(__dirname, 'users.json');

    try {
        let users = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
        const initialLength = users.length;
        users = users.filter(u => u.id !== userId);

        if (users.length < initialLength) {
            fs.writeFileSync(dataPath, JSON.stringify(users, null, 2), 'utf8');
            res.json({ message: `User with ID ${userId} deleted successfully.` });
        } else {
            res.status(404).json({ error: `User with ID ${userId} not found.` });
        }
    } catch (error) {
        next(error);
    }
});



// ==========================================
// 3. Fallback Routes and Global Exception Handling
// ==========================================

// Catch-all route for frontend (for SPA client-side routing like React Router)
app.use((req, res, next) => {
    const indexFile = path.join(__dirname, '../Design UniSphere SaaS Dashboard UI/dist/index.html');
    if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile); // Response method: sending an entire file natively in Express
    } else {
        res.status(404).send('Frontend build not found. Please run `npm run build` in the frontend directory.');
    }
});

// Global Error Handling Middleware
// Meaningful try/catch block will throw errors that land here via `next(error)`
app.use((err, req, res, next) => {
    console.error(`[Global Exception Handler] Error intercepted: ${err.message}`);
    // Respond with generic error message to the client while logging securely
    res.status(500).json({
        error: "Internal Server Error",
        details: err.message,
    });
});

app.listen(PORT, () => {
    console.log(`Express application successfully started on http://localhost:${PORT}`);
    console.log(`Routes Available:\n- GET /api/status\n- GET /api/users\n- GET /api/users/:id\n- POST /api/users\n- GET /api/stream-file`);
});
