const http = require("http");

http
  .createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Hello from Saad Imran's pipeline, SE-241078 - v2");
  })
  .listen(3000, () => console.log("Running on port 3000"));