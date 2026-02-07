import { ObjectId } from "mongodb";
import { db } from "../utils/db.js";

const collection = () => db.collection("products");

export const productRepository = {
  async findAll(query) {
    return collection().find(query).limit(10).toArray();
  },

  async findById(id) {
    const _id = new ObjectId(id);
    return collection().findOne({ _id });
  },

  async create(productData) {
    const result = await collection().insertOne(productData);
    return result;
  },

  async update(id, productData) {
    const _id = new ObjectId(id);
    await collection().updateOne({ _id }, { $set: productData });
    return _id;
  },

  async delete(id) {
    const _id = new ObjectId(id);
    await collection().deleteOne({ _id });
    return _id;
  },
};
