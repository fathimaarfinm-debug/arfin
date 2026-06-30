import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "../models/Product.js";

dotenv.config();

const products = [
  {
    title: "Laptop Dell Inspiron",
    description: "High‑performance laptop for students",
    price: 25000,
    category: "Electronics",
    stock: 5,
    image: {
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT62q84NCNWHy9bUiUXeonDLSAMA5m-lt6z0Q&s",
    },
  },
  {
    title: "Wireless Mouse",
    description: "Compact and ergonomic design",
    price: 800,
    category: "Accessories",
    stock: 20,
    image: {
      url: "https://static.vecteezy.com/system/resources/thumbnails/067/697/759/small/the-gray-wireless-mouse-features-colorful-led-light-accents-on-its-contours-offering-a-modern-design-for-everyday-use-png.png",
    },
  },
  {
    title: "Ball Point Pen",
    description: "Smooth writing pen for everyday use",
    price: 20,
    category: "Stationery",
    stock: 100,
    image: {
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvQ-xeNpcXZ50124bxMvMqTui1z1DkilXqGA&s",
    },
  },
  {
    title: "Campus Hoodie",
    description: "Blue hoodie with university logo",
    price: 1200,
    category: "Fashion",
    stock: 15,
    image: {
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmIVQwQoO3AfcJKpu2UeK8uwNXLNR2eU3F4Q&s",
    },
  },
  {
    title: "Engineering Drawing Kit",
    description: "Complete set with compass, ruler, and protractor",
    price: 500,
    category: "Accessories",
    stock: 25,
    image: {
      url: "https://i0.wp.com/www.shopatprince.com/wp-content/uploads/2020/01/20200004.jpg?fit=512%2C512&ssl=1",
    },
  },
  {
    title: "Physics Textbook",
    description: "Used, good condition textbook for physics",
    price: 300,
    category: "Books",
    stock: 10,
    image: {
      url: "https://png.pngtree.com/thumb_back/fh260/background/20220115/pngtree-physics-text-book-student-studying-book-photo-image_7922306.jpg",
    },
  },
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("✅ Products seeded successfully!");
    process.exit();
  } catch (error) {
    console.error("❌ Error seeding data:", error);
    process.exit(1);
  }
};

seedData();
