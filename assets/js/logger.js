const createLogger =
  (prefix = "log") =>
  (message) =>
    console.log(`${prefix}: ${message}`);

const systemLogger = createLogger("system");
systemLogger("user authenticated");
