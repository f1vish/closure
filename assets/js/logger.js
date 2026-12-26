function createLogger(prefix = 'log') {
  return function (message) {
    console.log(`${prefix}: ${message}`);
  };
}

const systemLogger = createLogger("system")
systemLogger("user authenticated")