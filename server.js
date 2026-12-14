const http = require("http");

const server = http.createServer((req, res) => {
    console.log("Method: ", req.method);
    const url = req.url;
    console.log("URL: ", url);

    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain");

    if (url === "/") res.end("Welcome to our server!");
    else if (url === "/users") res.end("List of users");
    else if (url === "/products") res.end("List of products");
    else {
        res.statusCode = 404;
        res.end("Not Found");
    }

    console.log("Status code: ", res.statusCode);
});

server.listen(3000, () => {
    console.log("SERVER IS LISTENING.");
});