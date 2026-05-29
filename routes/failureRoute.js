const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

router.get("/", (req, res) => {

  try {

    const filePath = path.join(
      __dirname,
      "../logs/errors.txt"
    );

    const data = fs.readFileSync(
      filePath,
      "utf8"
    );

    const lines = data
      .trim()
      .split("\n")
      .filter(line => line);

    res.json({
      totalFailures: lines.length,
      failures: lines.map(line => JSON.parse(line))
    });

  } catch {

    res.json({
      totalFailures: 0,
      failures: []
    });

  }

});

module.exports = router;