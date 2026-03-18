import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/productModel.js';
import data from './data.js';

dotenv.config();

mongoose.connect(process.env.MONGODB_URI);

const seedProducts = async () => {
  try {
    await Product.deleteMany({});
    await Product.insertMany(data.products);
    console.log('data seeded successfully');
    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

seedProducts();