import { productRepository } from "../repositories/productRepository.js";

function buildQuery(name, category) {
  const query = {};
  if (name) {
    query.name = new RegExp(name, "i");
  }
  if (category) {
    query.category = new RegExp(category, "i");
  }
  return query;
}

function withTimestamps(data, options = {}) {
  const now = new Date();
  if (options.createdAt) {
    return { ...data, created_at: now };
  }
  if (options.modifiedAt) {
    return { ...data, modified_at: now };
  }
  return data;
}

export const productService = {
  async getAllProducts(name, category) {
    const query = buildQuery(name, category);
    return productRepository.findAll(query);
  },

  async getProductById(id) {
    return productRepository.findById(id);
  },

  async createProduct(productData) {
    const data = withTimestamps(productData, { createdAt: true });
    return productRepository.create(data);
  },

  async updateProduct(id, productData) {
    const data = withTimestamps(productData, { modifiedAt: true });
    return productRepository.update(id, data);
  },

  async deleteProduct(id) {
    return productRepository.delete(id);
  },
};
