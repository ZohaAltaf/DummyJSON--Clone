import { Router } from "express";
import { connectToDatabase } from "../config/db.js";
import { ensureSeeded } from "../data/seedData.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const { db } = await connectToDatabase();
    await ensureSeeded(db);

    const [postsCount, productsCount, usersCount, recipesCount] = await Promise.all([
      db.collection("posts").countDocuments(),
      db.collection("products").countDocuments(),
      db.collection("users").countDocuments(),
      db.collection("recipes").countDocuments(),
    ]);

    res.render("index", {
      title: "DummyJSON Clone — Mock Data API & Docs",
      activePage: "home",
      stats: {
        posts: postsCount,
        products: productsCount,
        users: usersCount,
        recipes: recipesCount,
      },
    });
  } catch (err) {
    res.status(500).render("index", {
      title: "DummyJSON Clone",
      activePage: "home",
      stats: { posts: 4, products: 4, users: 4, recipes: 4 },
    });
  }
});

router.get("/about", (req, res) => {
  res.render("about", {
    title: "About — DummyJSON Clone",
    activePage: "about",
  });
});

router.get("/docs", (req, res) => {
  const baseUrl = `${req.protocol}://${req.get("host")}`;
  res.render("docs", {
    title: "API Documentation — DummyJSON Clone",
    activePage: "docs",
    baseUrl,
  });
});

export default router;