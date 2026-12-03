import { Router } from "express";
import { connectToDatabase } from "../config/db.js";
import { ensureSeeded } from "../data/seedData.js";

const router = Router();
const VALID_RESOURCES = ["posts", "products", "users", "recipes"];

router.param("resource", (req, res, next, resource) => {
  if (!VALID_RESOURCES.includes(resource)) {
    return res.status(404).json({
      error: "Resource not found",
      availableResources: VALID_RESOURCES,
    });
  }
  next();
});

router.get("/:resource", async (req, res) => {
  try {
    const { resource } = req.params;
    const limit = Math.max(0, parseInt(req.query.limit ?? "10", 10) || 10);
    const skip = Math.max(0, parseInt(req.query.skip ?? "0", 10) || 0);

    const { db } = await connectToDatabase();
    await ensureSeeded(db);

    const collection = db.collection(resource);
    const total = await collection.countDocuments();

    let cursor = collection.find({}, { projection: { _id: 0 } }).sort({ id: 1 }).skip(skip);
    if (limit > 0) {
      cursor = cursor.limit(limit);
    }

    const items = await cursor.toArray();

    return res.status(200).json({
      [resource]: items,
      total,
      skip,
      limit,
    });
  } catch (err) {
    return res.status(500).json({
      error: "Failed to fetch records from MongoDB",
      details: err.message,
    });
  }
});

router.get("/:resource/:id", async (req, res) => {
  try {
    const { resource, id } = req.params;
    const numericId = Number(id);

    if (!Number.isInteger(numericId) || numericId <= 0) {
      return res.status(400).json({ error: "Invalid ID parameter. Expected a positive integer." });
    }

    const { db } = await connectToDatabase();
    await ensureSeeded(db);

    const item = await db
      .collection(resource)
      .findOne({ id: numericId }, { projection: { _id: 0 } });

    if (!item) {
      return res.status(404).json({ error: `${resource.slice(0, -1)} with id ${numericId} not found.` });
    }

    return res.status(200).json(item);
  } catch (err) {
    return res.status(500).json({
      error: "Failed to fetch single record",
      details: err.message,
    });
  }
});

export default router;