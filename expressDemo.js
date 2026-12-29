const express = require("express");

const app = express();

function abcd(req, res) {
  res.send("Home page latest");
}

app.get("/", (req, res) => {
  res.send("Hoome with get method");
});
app.all("/", abcd);

app.listen(3000, () => {
  console.log("Express Server started @ 3000");
});
