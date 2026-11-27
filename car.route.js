const express = require("express");
const {
    getAllCars,
    getCarById,
    searchCars,
    getCarBrands,
    getCarStats
} = require("../controllers/car.controller");
const authMiddleware = require("../middlewares/auth.middleware");

const router = express.Router();

// Every car endpoint requires an authenticated session (cookie or Bearer token).
router.use(authMiddleware);

// Static endpoints (must precede the dynamic /:id route to prevent shadowing)
router.get("/search", searchCars);
router.get("/brands", getCarBrands);
router.get("/stats", getCarStats);

// Root collection endpoint
router.get("/", getAllCars);

// Dynamic ID endpoint
router.get("/:id", getCarById);

module.exports = router;
