const { z } = require("zod");

const studentSchema = z.object({
  name: z.string(),
  rollNo: z.number(),
  department: z.string()
});

module.exports = studentSchema;