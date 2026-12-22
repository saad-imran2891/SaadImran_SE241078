const http = require("http");

const server = http.createServer((req, res) => {
  res.end("Hello from Saad Imran's pipeline, SE-241078");
});

server.listen(3000, () => console.log("Running on port 3000"));