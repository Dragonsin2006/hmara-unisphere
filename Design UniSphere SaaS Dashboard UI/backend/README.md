# Introduction to Client-Server Architecture & NodeJS

This document provides a summary of the concepts covered in the ST1 syllabus regarding Node.js, Client-Server architecture, and frameworks.

## 1. Introduction to Client-Server Architecture
In a client-server architecture, the **client** (usually a web browser or mobile app) sends a request for resources or services, and the **server** (a centralized computer or program) processes that request and returns a response.
- **Request:** The client asks for data or an action (e.g., HTTP GET, POST).
- **Processing:** The server receives the request, processes it (perhaps fetching data from a database), and prepares a response.
- **Response:** The server sends the requested data or result back to the client.

## 2. Understanding NodeJS
Node.js is an open-source, cross-platform runtime environment that allows developers to execute JavaScript code outside of a web browser. It is built on Chrome's V8 JavaScript engine and uses an event-driven, non-blocking I/O model.

### Advantages of Node.js:
- **Asynchronous & Non-blocking:** Node.js never waits for an API to return data. It moves to the next API, making it highly performant for I/O-heavy operations.
- **Single Programming Language:** Developers can use JavaScript for both frontend and backend (Full Stack), reducing context switching and simplifying the tech stack.
- **Fast Execution:** Powered by the V8 engine, V8 compiles JavaScript directly to native machine code.
- **NVM/NPM Ecosystem:** Node Package Manager (NPM) provides a massive repository of open-source libraries and modules.
- **Scalability:** Handles a large number of concurrent connections efficiently.

### Disadvantages of Node.js:
- **CPU Intensive Tasks:** Because Node.js is single-threaded, heavy computational tasks will block the event loop, slowing down the entire server.
- **Callback Hell:** Deeply nested callbacks (though largely mitigated now by Promises and `async/await`) can make code hard to read and maintain.
- **Immature Tooling:** While improved over time, some modules in the NPM registry might be poor quality, lack documentation, or be abandoned.

## 3. Frameworks: Express.js
While Node.js provides core modules like `http` to build servers, frameworks abstract away the repetitive tasks.
- **Express.js:** The most popular web framework for Node.js. It provides a robust set of features for building web and mobile applications.
- **Key Features:**
  - Easy route handling (`GET`, `POST`, `PUT`, `DELETE`).
  - Middleware support (for parsing bodies, logging, handling errors).
  - Serving static files easily.
  - Integration with various templating engines.

## 4. Serving Static Files and Routing
Routing refers to determining how an application responds to a client request to a particular endpoint, which is a URI (or path) and a specific HTTP request method (GET, POST, etc.).
- **Route Paths:** E.g., `/api/users`.
- **Route Parameters:** Dynamic segments in the URL, e.g., `/api/users/:id`.
- **Response Methods:** `res.send()`, `res.json()`, `res.sendFile()`, `res.status()`.
- **Static Files:** Express provides `express.static()` to easily serve images, CSS, and JS files from a directory. We can also use native `fs.createReadStream` to pipe files to the response object.
