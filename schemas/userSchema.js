const { z } = require("zod");

const userSchema = z.object({
  name: z.string(),
  age: z.number(),
  skills: z.array(z.string())
});

module.exports = userSchema;