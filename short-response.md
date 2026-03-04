# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content.

---

## Question 1: Server Basics

What does it mean for a server to be "listening"? In your answer, explain the roles of **host**, **port**, and **localhost**.

**Your answer here**:

When a **server** is listening, it is waiting to receive any incoming **HTTP** requests on a specific **port** of that server. Each server is a **host** with its own unique network address that allows requests to be made to it. When we're developing, we use **localhost** as the hostname since it refers to our own computer.


---

## Question 2: req and res

In the callback passed to `http.createServer((req, res) => { ... })`, what are `req` and `res`? Give at least one example of a property or method from each, and explain what it does.

**Your answer here**:

In an **HTTP** server, the `req` object holds all of the information about an incoming request. An example of this would be the `req.method` property which refers to the HTTP method of the request.

 The `res` object allows us to set headers for and write a response body back to the client. For example, the `res.writeHead()` method allows us to set the status code and headers of the response.

---

## Question 3: Routing

What is **routing** in the context of a server, and how do you implement it using `node:http`? Why is it important to use `return` after calling `res.end()`?

**Your answer here**:

**Routing** in the context of a server is how we decide to handle each HTTP request made to the server based on its **URL** and **method**.  We create each route in `node:http` by having an `if` statement that checks the request's url and its method within the callback of the server. Once we have those properties, we can create a response for that request.

```js
if (method === 'GET' && url === '/api/joke') {
    res.writeHead(200, { 'Content-Type': 'application/json' })

    res.end(JSON.stringify({ setup: 'Why did the chicken cross the road?', punchline: 'To get to the other side.' }));
    return;
    }
```
We use a `return` statement after calling `res.end()` because that method can only be invoked once per request. The `return` will end our logic early for that route, and prevent the invocation of `res.end()` methods within other routes.