import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

const FALLBACK_IMAGE = "https://via.placeholder.com/300x200.png?text=CampusKart";

const normalizeImageUrl = (image) => {
  if (!image) return FALLBACK_IMAGE;

  if (typeof image === "string") {
    const trimmed = image.trim();
    return /^https?:\/\//i.test(trimmed) ? trimmed : FALLBACK_IMAGE;
  }

  if (typeof image === "object" && image !== null) {
    const url = typeof image.url === "string" ? image.url.trim() : "";
    return /^https?:\/\//i.test(url) ? url : FALLBACK_IMAGE;
  }

  return FALLBACK_IMAGE;
};

// ✅ Get orders (admin sees all, user sees own)
export const getOrders = async (req, res) => {
  try {
    const query = req.user?.isAdmin ? {} : { user: req.user._id };
    const orders = await Order.find(query)
      .sort({ createdAt: -1 })
      .populate("user", "name email")
      .populate("items.product", "title price image");
    res.json(orders);
  } catch (error) {
    console.error("Get orders error:", error);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};

// ✅ Create order with stock validation + delivery estimate
export const createOrder = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const { paymentMethod, address } = req.body;
    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // Stock validation
    for (const item of cart.items) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      if (item.quantity > product.stock) {
        return res.status(400).json({ message: `${product.title} is out of stock` });
      }
    }

    // Reduce stock
    for (const item of cart.items) {
      const product = await Product.findById(item.product);
      product.stock -= item.quantity;
      await product.save();
    }

    // Create order
    const order = new Order({
      user: req.user._id,
      items: cart.items.map((item) => ({
        product: item.product,
        title: item.title,
        price: item.price,
        quantity: item.quantity,
        image: normalizeImageUrl(item.image || item.product?.image), // ✅ normalize image
      })),
      total: cart.total,
      paymentMethod,
      address,
      status: "Ordered",
      deliveryEstimate: "Arrives in 3 days",
    });

    const createdOrder = await order.save();

    // Clear cart
    cart.items = [];
    cart.total = 0;
    await cart.save();

    const populatedOrder = await Order.findById(createdOrder._id)
      .populate("items.product", "title price image");
    res.status(201).json(populatedOrder);
  } catch (error) {
    console.error("Order creation error:", error);
    res.status(500).json({ message: "Failed to create order" });
  }
};

// ✅ Cancel order
export const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (
      order.user.toString() !== req.user._id.toString() &&
      !req.user.isAdmin
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    order.isCancelled = true;
    order.status = "Cancelled";
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (error) {
    console.error("Cancel order error:", error);
    res.status(500).json({ message: "Failed to cancel order" });
  }
};
