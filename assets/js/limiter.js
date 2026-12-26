function createLimiter(limit) {
  let callsCount = 0;

  return function (...args) {
    if (callsCount >= limit) {
      return "limit has been reached";
    }

    callsCount += 1;
    return args;
  };
}

const limited = createLimiter(2);

console.log(limited("first"));
console.log(limited("second"));
console.log(limited("third"));