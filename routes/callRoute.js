const express = require("express");
const fs = require("fs");

const router = express.Router();

const generateResponse =
  require("../services/geminiService");

const userSchema =
  require("../schemas/userSchema");

const studentSchema =
  require("../schemas/studentSchema");

const productSchema =
  require("../schemas/productSchema");

router.post("/", async (req, res) => {

  const { prompt, schema } = req.body;

  let selectedSchema;

  switch (schema) {

    case "student":
      selectedSchema = studentSchema;
      break;

    case "product":
      selectedSchema = productSchema;
      break;

    default:
      selectedSchema = userSchema;
  }

  let attempts = 0;
  let lastError = "";
  let finalResponse = "";

  while (attempts < 3) {

    attempts++;

    try {

      let schemaExample = "";

      if (schema === "student") {

        schemaExample = `
{
  "name":"string",
  "rollNo":123,
  "department":"string"
}
`;

      } else if (schema === "product") {

        schemaExample = `
{
  "productName":"string",
  "price":1000,
  "category":"string"
}
`;

      } else {

        schemaExample = `
{
  "name":"string",
  "age":20,
  "skills":["string"]
}
`;
      }

      const currentPrompt =
        attempts === 1
          ? `
Return ONLY valid JSON.

Schema:

${schemaExample}

User Request:
${prompt}
`
          : `
Your previous response failed validation.

Error:
${lastError}

Return ONLY valid JSON.

Schema:

${schemaExample}
`;

      finalResponse =
        await generateResponse(currentPrompt);

      const cleaned =
        finalResponse
          .replace(/```json/g, "")
          .replace(/```/g, "");

      const parsed =
        JSON.parse(cleaned);

      selectedSchema.parse(parsed);

      return res.json({
        success: true,
        attempts,
        correctionNeeded:
          attempts > 1,
        schema,
        data: parsed
      });

    } catch (error) {

      lastError = error.message;

      const log = {
        timestamp: new Date(),
        schema,
        attempt: attempts,
        error: lastError,
        response: finalResponse
      };

      fs.appendFileSync(
        "./logs/errors.txt",
        JSON.stringify(log) + "\n"
      );
    }
  }

  return res.status(400).json({
    success: false,
    attempts,
    schema,
    error: lastError
  });

});

module.exports = router;