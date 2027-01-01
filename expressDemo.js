const express = require("express");

const app = express();

const students = [
  { name: "arjun", roll: 801, spi: 1.2 },
  { name: "bala", roll: 802, spi: 3.4 },
  { name: "rajkot", roll: 803, spi: 5.3 },
  { name: "gujarat", roll: 804, spi: 6.6 },
  { name: "India", roll: 805, spi: 7.2 },
  { name: "Earth", roll: 806, spi: 9.1 },
];

app.get("/students", (req, res) => {
  res.send(students);
});

app.get("/students/:roll", (req, res) => {
  const ans = students.find((temp) => temp.roll == req.params.roll);
  res.send(ans);
});

app.get("/students/filter/:lowerSpi-:higherSpi", (req, res) => {
  const ans = students.filter(
    (temp) => temp.spi > req.params.lowerSpi && temp.spi < req.params.higherSpi,
  );
  res.send(ans);
});

app.listen(3000, () => {
  console.log("Express Server started @ 3000");
});
