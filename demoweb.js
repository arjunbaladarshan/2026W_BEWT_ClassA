const http = require("http");

const server = http.createServer((req, res) => {
  console.log(req.method);
  res.setHeader("Content-Type", "text/html");
  if (req.url == "/" && req.method == "GET") {
    res.end("Home page with get method");
  } else if (req.url == "/" && req.method == "POST") {
    res.end("Home page with post method");
  } else if (req.url == "/about") {
    res.end("About page");
  } else if (req.url == "/contact") {
    res.end("Contact page");
  } else {
    res.end("Kale joine kais");
  }
});

server.listen(3000, () => {
  console.log("Server started @ 3000");
});
