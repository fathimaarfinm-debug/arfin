import Product from "../models/Product.js";

const FALLBACK_IMAGE = "https://via.placeholder.com/300x200.png?text=CampusKart";

const normalizeImageValue = (image) => {
  if (!image || (typeof image === "string" && !image.trim())) {
    return { url: FALLBACK_IMAGE };
  }

  if (typeof image === "string") {
    const trimmed = image.trim();
    return /^https?:\/\//i.test(trimmed) ? { url: trimmed } : { url: FALLBACK_IMAGE };
  }

  if (typeof image === "object" && image !== null) {
    if (typeof image.url === "string" && image.url.trim()) {
      return { url: image.url.trim() };
    }
    return { url: FALLBACK_IMAGE };
  }

  return { url: FALLBACK_IMAGE };
};

const toProductResponse = (product) => {
  const data = product.toObject ? product.toObject() : product;
  return {
    ...data,
    image: normalizeImageValue(data.image),
  };
};

// Relevance scoring for search
const getRelevanceScore = (product, searchTerm) => {
  const normalized = searchTerm.toLowerCase();
  const title = product.title.toLowerCase();
  const description = product.description.toLowerCase();
  const category = product.category.toLowerCase();
  if (title === normalized) return 100;
  if (title.includes(normalized)) return 80;
  if (description.includes(normalized)) return 60;
  if (category.includes(normalized)) return 40;
  return 0;
};

// Get products (search + sort newest → trending)
export const getProducts = async (req, res) => {
  try {
    const searchTerm = req.query.search?.trim();
    const category = req.query.category ? { category: req.query.category } : {};

    const searchQuery = searchTerm
      ? {
          $or: [
            { title: { $regex: searchTerm, $options: "i" } },
            { description: { $regex: searchTerm, $options: "i" } },
            { category: { $regex: searchTerm, $options: "i" } },
          ],
        }
      : {};

    const products = await Product.find({ ...searchQuery, ...category });

    const sortedProducts = searchTerm
      ? products
          .map((product) => ({
            ...toProductResponse(product),
            score: getRelevanceScore(product, searchTerm),
            trendScore: Number(product.stock || 0),
          }))
          .sort(
            (a, b) =>
              b.score - a.score ||
              new Date(b.createdAt) - new Date(a.createdAt) ||
              b.trendScore - a.trendScore
          )
      : products
          .map(toProductResponse)
          .sort(
            (a, b) =>
              new Date(b.createdAt) - new Date(a.createdAt) ||
              Number(b.stock || 0) - Number(a.stock || 0)
          );

    res.json(sortedProducts);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ message: "Failed to fetch products" });
  }
};

// Get single product
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) res.json(toProductResponse(product));
    else res.status(404).json({ message: "Product not found" });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch product" });
  }
};

// Create product
export const createProduct = async (req, res) => {
  try {
    const { title, description, price, category, image, stock } = req.body;

    if (!title || !description || !price || !category) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const product = new Product({
      title,
      description,
      price,
      category,
      image: normalizeImageValue(image),
      stock: Number(stock || 10),
      user: req.user?._id || null,
    });

    const createdProduct = await product.save();
    res.status(201).json(toProductResponse(createdProduct));
  } catch (error) {
    console.error("Error creating product:", error);
    res.status(500).json({ message: "Failed to create product" });
  }
};

// Update product
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    product.title = req.body.title || product.title;
    product.description = req.body.description || product.description;
    product.price = req.body.price || product.price;
    product.category = req.body.category || product.category;
    product.image = normalizeImageValue(req.body.image || product.image);
    product.stock =
      req.body.stock !== undefined ? Number(req.body.stock) : product.stock;

    const updatedProduct = await product.save();
    res.json(toProductResponse(updatedProduct));
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({ message: "Failed to update product" });
  }
};

// Delete product
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product removed" });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({ message: "Failed to delete product" });
  }
};

// Get categories
export const getCategories = async (req, res) => {
  try {
    const categories = await Product.distinct("category");
    res.json(
      categories.length
        ? categories
        : ["Books", "Electronics", "Fashion", "Accessories", "Study Tools"]
    );
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch categories" });
  }
};
