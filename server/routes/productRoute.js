import { Router } from "express";
import { productController } from "../controllers/productController.js";
import { productValidation } from "../middlewares/productValidation.js";

const router = Router();

router.get("/", productController.getAllProducts);
router.get("/:id", productController.getProductById);
router.post("/", productValidation.validateProduct, productController.createProduct);
router.put("/:id", productValidation.validateProduct, productController.updateProduct);
router.delete("/:id", productController.deleteProduct);

export default router;
