// backend/seedProducts.js
require("dotenv").config();
const connectDB = require("./config/db");
const Product = require("./models/Product");

function placeholder(name) {
  // encode name for URL and replace spaces with + for nicer display
  return `https://via.placeholder.com/600x400.png?text=${encodeURIComponent(name)}`;
}

const products = [
  { name: "Classic White Tee", description: "Soft cotton t-shirt", price: 499, category: "Men", sizes: ["S","M","L","XL"], stock: 120, image: placeholder("Classic White Tee") },
  { name: "Black V-Neck Tee", description: "Comfort fit v-neck", price: 549, category: "Men", sizes: ["S","M","L","XL"], stock: 90, image: placeholder("Black V-Neck Tee") },
  { name: "Blue Denim Jeans", description: "Regular fit denim jeans", price: 1599, category: "Men", sizes: ["30","32","34","36"], stock: 60, image: placeholder("Blue Denim Jeans") },
  { name: "Slim Chino Pants", description: "Casual chinos", price: 1299, category: "Men", sizes: ["30","32","34","36"], stock: 70, image: placeholder("Slim Chino Pants") },
  { name: "Striped Polo Shirt", description: "Breathable polo", price: 699, category: "Men", sizes: ["S","M","L","XL"], stock: 80, image: placeholder("Striped Polo Shirt") },

  { name: "Hooded Sweatshirt", description: "Cozy fleece hoodie", price: 1499, category: "Men", sizes: ["S","M","L","XL"], stock: 85, image: placeholder("Hooded Sweatshirt") },
  { name: "Athletic Shorts", description: "Quick-dry shorts", price: 699, category: "Men", sizes: ["S","M","L","XL"], stock: 120, image: placeholder("Athletic Shorts") },
  { name: "Running Shoes", description: "Lightweight sneakers", price: 3499, category: "Men", sizes: ["8","9","10","11"], stock: 45, image: placeholder("Running Shoes") },
  { name: "Leather Belt", description: "Genuine leather belt", price: 799, category: "Men", sizes: ["M","L","XL"], stock: 150, image: placeholder("Leather Belt") },
  { name: "Summer Shorts", description: "Casual linen shorts", price: 899, category: "Men", sizes: ["30","32","34"], stock: 65, image: placeholder("Summer Shorts") },

  { name: "Windbreaker Jacket", description: "Light windbreaker", price: 1599, category: "Men", sizes: ["S","M","L","XL"], stock: 55, image: placeholder("Windbreaker Jacket") },
  { name: "Graphic Hoodie", description: "Statement hoodie", price: 1499, category: "Men", sizes: ["S","M","L","XL"], stock: 75, image: placeholder("Graphic Hoodie") },
  { name: "Cargo Pants", description: "Utility cargo pants", price: 1799, category: "Men", sizes: ["30","32","34","36"], stock: 40, image: placeholder("Cargo Pants") },
  { name: "Linen Shirt", description: "Breathable linen shirt", price: 1199, category: "Men", sizes: ["S","M","L","XL"], stock: 70, image: placeholder("Linen Shirt") },

  { name: "Floral Summer Dress", description: "Lightweight summer dress", price: 1799, category: "Women", sizes: ["S","M","L"], stock: 50, image: placeholder("Floral Summer Dress") },
  { name: "Wrap Midi Dress", description: "Elegant wrap midi", price: 1999, category: "Women", sizes: ["S","M","L"], stock: 40, image: placeholder("Wrap Midi Dress") },
  { name: "Denim Jacket", description: "Classic denim jacket", price: 2499, category: "Women", sizes: ["S","M","L"], stock: 35, image: placeholder("Denim Jacket") },
  { name: "High Waist Jeans", description: "Stretch denim", price: 1699, category: "Women", sizes: ["26","28","30"], stock: 55, image: placeholder("High Waist Jeans") },
  { name: "Casual Tank Top", description: "Streetwear tank", price: 399, category: "Women", sizes: ["S","M","L"], stock: 100, image: placeholder("Casual Tank Top") },

  { name: "Pleated Skirt", description: "Midi pleated skirt", price: 1299, category: "Women", sizes: ["S","M","L"], stock: 40, image: placeholder("Pleated Skirt") },
  { name: "Silk Blouse", description: "Soft silk blouse", price: 2199, category: "Women", sizes: ["S","M","L"], stock: 25, image: placeholder("Silk Blouse") },
  { name: "Trench Coat", description: "Long trench coat", price: 3999, category: "Women", sizes: ["S","M","L"], stock: 20, image: placeholder("Trench Coat") },
  { name: "Ankle Boots", description: "Leather ankle boots", price: 2899, category: "Women", sizes: ["36","37","38","39"], stock: 30, image: placeholder("Ankle Boots") },
  { name: "Casual Sneakers", description: "Everyday sneakers", price: 2499, category: "Women", sizes: ["36","37","38","39"], stock: 60, image: placeholder("Casual Sneakers") },

  { name: "Cozy Cardigan", description: "Knit cardigan", price: 1299, category: "Women", sizes: ["S","M","L"], stock: 45, image: placeholder("Cozy Cardigan") },

  { name: "Kids Graphic Tee", description: "Cute printed tee", price: 349, category: "Kids", sizes: ["2","4","6","8"], stock: 70, image: placeholder("Kids Graphic Tee") },
  { name: "Kids Jogger Pants", description: "Comfort joggers", price: 499, category: "Kids", sizes: ["2","4","6","8"], stock: 60, image: placeholder("Kids Jogger Pants") },
  { name: "Baby Romper", description: "Soft cotton romper", price: 599, category: "Kids", sizes: ["0-3m","3-6m"], stock: 40, image: placeholder("Baby Romper") },
  { name: "Kids Hoodie", description: "Warm hoodie", price: 799, category: "Kids", sizes: ["4","6","8"], stock: 50, image: placeholder("Kids Hoodie") },
  { name: "Kids Denim Jacket", description: "Mini denim jacket", price: 1099, category: "Kids", sizes: ["4","6","8"], stock: 30, image: placeholder("Kids Denim Jacket") },

  { name: "Leather Wallet", description: "Slim leather wallet", price: 899, category: "Accessories", sizes: [], stock: 140, image: placeholder("Leather Wallet") },
  { name: "Winter Scarf", description: "Warm knitted scarf", price: 599, category: "Accessories", sizes: [], stock: 90, image: placeholder("Winter Scarf") },
  { name: "Beanie Hat", description: "Warm beanie", price: 399, category: "Accessories", sizes: [], stock: 100, image: placeholder("Beanie Hat") },
  { name: "Sunglasses", description: "UV protection sunglasses", price: 1299, category: "Accessories", sizes: [], stock: 85, image: placeholder("Sunglasses") },
  { name: "Travel Backpack", description: "Durable travel backpack", price: 2799, category: "Accessories", sizes: [], stock: 40, image: placeholder("Travel Backpack") },

  { name: "Office Shirt", description: "Formal office shirt", price: 1099, category: "Men", sizes: ["S","M","L","XL"], stock: 60, image: placeholder("Office Shirt") },
  { name: "Evening Gown", description: "Elegant evening gown", price: 6999, category: "Women", sizes: ["S","M","L"], stock: 15, image: placeholder("Evening Gown") },
  { name: "Athleisure Set", description: "Matching top & bottom set", price: 2999, category: "Men", sizes: ["S","M","L","XL"], stock: 50, image: placeholder("Athleisure Set") },
  { name: "Formal Trousers", description: "Tailored formal trousers", price: 1899, category: "Men", sizes: ["30","32","34","36"], stock: 45, image: placeholder("Formal Trousers") }
];

async function seed() {
  try {
    await connectDB();
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log("Products seeded!");
    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
}

seed();
