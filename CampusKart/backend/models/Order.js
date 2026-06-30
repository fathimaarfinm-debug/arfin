import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    title: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
    image: {
      type: mongoose.Schema.Types.Mixed,
      default: { url: "https://via.placeholder.com/300x200.png?text=CampusKart" },
    },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: [orderItemSchema],
    total: { type: Number, required: true },
    status: { type: String, default: "Ordered" },
    paymentMethod: { type: String, required: true },
    address: { type: String, required: true },
    deliveryEstimate: { type: String, default: "Arrives in 3 days" },
    isCancelled: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);
export default Order;
