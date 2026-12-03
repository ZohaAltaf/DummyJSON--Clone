export const SEED_DATA = {
  posts: [
    {
      id: 1,
      title: "Why Structured Mock APIs Speed Up Frontend Teams",
      body: "Predictable pagination, realistic payloads, and instant responses let UI engineers build and test without waiting on backend bottlenecks.",
      userId: 1,
      tags: ["api", "architecture", "frontend"],
      views: 420,
    },
    {
      id: 2,
      title: "Using Native MongoClient in Node.js Applications",
      body: "Working directly with MongoDB's official driver gives fine-grained control over queries, projections, limits, and connection reuse.",
      userId: 2,
      tags: ["mongodb", "nodejs", "backend"],
      views: 615,
    },
    {
      id: 3,
      title: "Server-Rendered Docs with Express and EJS",
      body: "EJS partials keep headers, navigation, and footers modular while rendering dynamic documentation pages cleanly on the server.",
      userId: 1,
      tags: ["express", "ejs", "ssr"],
      views: 310,
    },
    {
      id: 4,
      title: "Designing Clean REST Endpoints with Pagination",
      body: "Supporting limit and skip query parameters makes collection endpoints predictable and easy to consume in client applications.",
      userId: 3,
      tags: ["rest", "pagination", "web"],
      views: 530,
    },
  ],
  products: [
    {
      id: 1,
      title: "Mechanical Studio Keyboard",
      category: "electronics",
      price: 129,
      rating: 4.8,
      stock: 24,
      brand: "KeyCraft",
    },
    {
      id: 2,
      title: "Minimalist Desk Lamp",
      category: "home-decor",
      price: 64,
      rating: 4.6,
      stock: 40,
      brand: "LumenLab",
    },
    {
      id: 3,
      title: "Insulated Steel Tumbler",
      category: "lifestyle",
      price: 29,
      rating: 4.9,
      stock: 85,
      brand: "PeakSip",
    },
    {
      id: 4,
      title: "Ergonomic Laptop Riser",
      category: "accessories",
      price: 49,
      rating: 4.7,
      stock: 32,
      brand: "DeskForm",
    },
  ],
  users: [
    {
      id: 1,
      firstName: "Zoha",
      lastName: "Altaf",
      email: "zoha@example.dev",
      role: "Full-Stack Developer",
      city: "Karachi",
    },
    {
      id: 2,
      firstName: "Amina",
      lastName: "Tariq",
      email: "amina@example.dev",
      role: "API Architect",
      city: "Lahore",
    },
    {
      id: 3,
      firstName: "Bilal",
      lastName: "Hussain",
      email: "bilal@example.dev",
      role: "Systems Engineer",
      city: "Islamabad",
    },
    {
      id: 4,
      firstName: "Sana",
      lastName: "Raza",
      email: "sana@example.dev",
      role: "Technical Writer",
      city: "Karachi",
    },
  ],
  recipes: [
    {
      id: 1,
      name: "Spiced Chickpea & Herb Bowl",
      cuisine: "Mediterranean",
      prepTimeMinutes: 15,
      cookTimeMinutes: 20,
      servings: 2,
      ingredients: ["Chickpeas", "Olive oil", "Cumin", "Cucumber", "Lemon juice"],
    },
    {
      id: 2,
      name: "Garlic Butter Herb Pasta",
      cuisine: "Italian",
      prepTimeMinutes: 10,
      cookTimeMinutes: 15,
      servings: 3,
      ingredients: ["Pasta", "Butter", "Garlic", "Parsley", "Parmesan"],
    },
    {
      id: 3,
      name: "Ginger Cardamom Chai",
      cuisine: "South Asian",
      prepTimeMinutes: 5,
      cookTimeMinutes: 10,
      servings: 2,
      ingredients: ["Tea leaves", "Milk", "Water", "Fresh ginger", "Cardamom pods"],
    },
    {
      id: 4,
      name: "Avocado Citrus Salad",
      cuisine: "Modern",
      prepTimeMinutes: 10,
      cookTimeMinutes: 0,
      servings: 2,
      ingredients: ["Avocado", "Orange segments", "Red onion", "Mint", "Vinaigrette"],
    },
  ],
};

export async function ensureSeeded(db) {
  const collections = ["posts", "products", "users", "recipes"];

  for (const name of collections) {
    const col = db.collection(name);
    const count = await col.countDocuments();
    if (count === 0) {
      await col.insertMany(SEED_DATA[name]);
    }
  }
}