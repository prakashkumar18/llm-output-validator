const { z } = require("zod");

const productSchema = z.object({
  productName: z.string(),
  price: z.number(),
  category: z.string()
});

module.exports = productSchema;