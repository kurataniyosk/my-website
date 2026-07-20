const express = require("express");

const app = express();

app.set("trust proxy", true);

app.use((req, res, next) => {
  const forwardedFor = req.headers["x-forwarded-for"];
  const ip =
    (typeof forwardedFor === "string"
      ? forwardedFor.split(",")[0].trim()
      : null) ||
    req.ip ||
    req.socket.remoteAddress;

  console.log(
    `${new Date().toISOString()} | IP: ${ip} | ${req.method} ${req.originalUrl}`
  );

  next();
});

app.use(express.static("public"));

const port = process.env.PORT || 3000;

app.listen(port, "0.0.0.0", () => {
  console.log(`Server started on port ${port}`);
});
