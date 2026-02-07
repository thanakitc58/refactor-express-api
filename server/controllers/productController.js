import { productService } from "../services/productService.js";

function toInputDTO(body) {
  return {
    name: body.name,
    price: body.price,
    image: body.image,
    description: body.description,
    category: body.category,
  };
}

export const productController = {
  async getAllProducts(req, res) {
    try {
      const name = req.query.keywords;
      const category = req.query.category;
      const data = await productService.getAllProducts(name, category);
      return res.json({ data });
    } catch (error) {
      return res.status(500).json({ message: `${error}` });
    }
  },

  async getProductById(req, res) {
    try {
      const id = req.params.id;
      const data = await productService.getProductById(id);
      return res.json({ data });
    } catch (error) {
      return res.status(500).json({ message: `${error}` });
    }
  },

  async createProduct(req, res) {
    try {
      const productData = toInputDTO(req.body);
      const result = await productService.createProduct(productData);
      const insertedId = result.insertedId;
      return res.json({
        message: `Product Id ${insertedId} has been created successfully`,
      });
    } catch (error) {
      return res.status(500).json({ message: `${error}` });
    }
  },

  async updateProduct(req, res) {
    try {
      const id = req.params.id;
      const productData = toInputDTO(req.body);
      const productId = await productService.updateProduct(id, productData);
      return res.json({
        message: `Movie record ${productId} has been updated successfully`,
      });
    } catch (error) {
      return res.status(500).json({ message: `${error}` });
    }
  },

  async deleteProduct(req, res) {
    try {
      const id = req.params.id;
      const productId = await productService.deleteProduct(id);
      return res.json({
        message: `Movie record ${productId} has been deleted successfully`,
      });
    } catch (error) {
      return res.status(500).json({ message: `${error}` });
    }
  },
};
