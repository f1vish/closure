function createAdder(start = 0) {
  let total = start;

  return function (value) {
    total += value;
    return total;
  };
}

const adder = createAdder(10)
console.log(adder(50));