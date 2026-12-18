function squaredOfInput(temp) {
  return temp * temp;
}
function circle(r) {
  return Math.PI * squaredOfInput(r);
}

function square(l) {
  return l * l;
}

module.exports = { circle, square };
