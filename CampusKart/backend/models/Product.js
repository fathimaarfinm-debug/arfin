import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    image: {
      url: {
        type: String,
        default: "https://via.placeholder.com/300x200.png?text=CampusKart"
      }
    },
    stock: { type: Number, required: true, default: 10, min: 0 },
    gallery: [
      {
        url: { type: String }
      }
    ]
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
