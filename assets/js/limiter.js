const createLimiter =
  (limit, callsCount = 0) =>
  () =>
    callsCount < limit ? (callsCount++, "ok") : "Error";

const limited = createLimiter(2);

console.log(limited("first"));
console.log(limited("second"));
console.log(limited("third"));
