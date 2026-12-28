const createAdder =
  (total = 0) =>
  (value) =>
    (total += value);

const adder = createAdder(10);
console.log(adder(50));
