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

export const getCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id })
    .populate("items.product", "title price image");
  if (!cart) {
    return res.json({ items: [], total: 0 });
  }
  res.json(cart);
};

export const addToCart = async (req, res) => {
  const { productId, quantity } = req.body;
  const product = await Product.findById(productId);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const requestedQuantity = Math.max(1, Number(quantity) || 1);
  if (requestedQuantity > product.stock) {
    return res.status(400).json({ message: "Out of Stock" });
  }

  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    cart = new Cart({ user: req.user._id, items: [] });
  }

  const itemIndex = cart.items.findIndex(
    (item) => item.product.toString() === productId
  );
  if (itemIndex > -1) {
    const nextQuantity = cart.items[itemIndex].quantity + requestedQuantity;
    if (nextQuantity > product.stock) {
      return res.status(400).json({ message: "Out of Stock" });
    }
    cart.items[itemIndex].quantity = nextQuantity;
  } else {
    cart.items.push({
      product: product._id,
      title: product.title,
      price: product.price,
      quantity: requestedQuantity,
      image: normalizeImageUrl(product.image), // ✅ store normalized image
    });
  }

  cart.total = cart.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  await cart.save();

  const populatedCart = await Cart.findById(cart._id)
    .populate("items.product", "title price image");
  res.status(201).json(populatedCart);
};

export const updateCartItem = async (req, res) => {
  const { quantity } = req.body;
  const cart = await Cart.findOne({ user: req.user._id });

  if (!cart) return res.status(404).json({ message: "Cart not found" });

  const item = cart.items.find(
    (item) => item.product.toString() === req.params.id
  );
  if (!item) return res.status(404).json({ message: "Cart item not found" });

  const product = await Product.findById(item.product);
  if (!product) return res.status(404).json({ message: "Product not found" });

  const requestedQuantity = Math.max(1, Number(quantity) || 1);
  if (requestedQuantity > product.stock) {
    return res.status(400).json({ message: "Out of Stock" });
  }

  item.quantity = requestedQuantity;
  cart.total = cart.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  await cart.save();
  const populatedCart = await Cart.findById(cart._id)
    .populate("items.product", "title price image");
  res.json(populatedCart);
};

export const removeCartItem = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) return res.status(404).json({ message: "Cart not found" });

  cart.items = cart.items.filter(
    (item) => item.product.toString() !== req.params.id
  );
  cart.total = cart.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  await cart.save();
  const populatedCart = await Cart.findById(cart._id)
    .populate("items.product", "title price image");
  res.json(populatedCart);
};
