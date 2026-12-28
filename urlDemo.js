const url = require("url");

const path = "https://arjunbala.com:1234/demo.php?un=ajun&pw=bala";

const ans = url.parse(path, true);

if (ans.query.un == "arjun" && ans.query.pw == "bala") {
  console.log("Welcome");
} else {
  console.log("Unauthorized");
}
