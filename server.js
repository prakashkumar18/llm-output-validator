const express = require("express");
const cors = require("cors");
require("dotenv").config();
console.log("KEY LOADED:", process.env.GEMINI_API_KEY ? "YES" : "NO");

const callRoute =
  require("./routes/callRoute");

const metricsRoute =
  require("./routes/metricsRoute");

const failureRoute =
  require("./routes/failureRoute");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/call", callRoute);
app.use("/metrics", metricsRoute);
app.use("/failures", failureRoute);

app.get("/", (req, res) => {

  res.send(
    "LLM Output Validator Running"
  );

});

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );

});