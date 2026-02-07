function validateProduct(req, res, next) {
  const body = req.body || {};
  const errors = [];

  if (typeof body.name !== "string" || body.name.trim() === "") {
    errors.push("name must be a non-empty string");
  }
  const price = body.price;
  if (typeof price !== "number" || price <= 0) {
    errors.push("price must be a number greater than 0");
  }
  if (typeof body.image !== "string" || body.image.trim() === "") {
    errors.push("image must be a non-empty string");
  }
  if (typeof body.description !== "string" || body.description.trim() === "") {
    errors.push("description must be a non-empty string");
  } else if (body.description.trim().length < 10) {
    errors.push("description must be at least 10 characters");
  }
  if (typeof body.category !== "string" || body.category.trim() === "") {
    errors.push("category must be a non-empty string");
  }

  if (errors.length > 0) {
    return res.status(400).json({ message: errors.join("; ") });
  }
  next();
}

export const productValidation = { validateProduct };
