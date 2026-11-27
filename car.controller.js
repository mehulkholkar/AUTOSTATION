const mongoose = require("mongoose");
const Car = require("../models/car.model");

function escapeRegex(text) {
    return text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
}

async function getAllCars(req, res) {
    try {
        const {
            brand,
            fuelType,
            bodyType,
            transmission,
            minPrice,
            maxPrice,
            page = 1,
            limit = 12
        } = req.query;

        const filter = { isActive: true };

        // Brand filter (case-insensitive)
        if (brand && typeof brand === "string" && brand.trim()) {
            filter.brand = new RegExp(`^${escapeRegex(brand.trim())}$`, "i");
        }

        // Fuel Type filter
        if (fuelType && typeof fuelType === "string" && fuelType.trim()) {
            filter.fuelType = fuelType.trim();
        }

        // Body Type filter
        if (bodyType && typeof bodyType === "string" && bodyType.trim()) {
            filter.bodyType = bodyType.trim();
        }

        // Transmission filter
        if (transmission && typeof transmission === "string" && transmission.trim()) {
            filter.transmission = transmission.trim();
        }

        // Price range filter
        if (minPrice !== undefined || maxPrice !== undefined) {
            filter.price = {};
            const parsedMin = Number(minPrice);
            const parsedMax = Number(maxPrice);

            if (!isNaN(parsedMin) && parsedMin >= 0) {
                filter.price.$gte = parsedMin;
            }
            if (!isNaN(parsedMax) && parsedMax > 0) {
                filter.price.$lte = parsedMax;
            }

            if (Object.keys(filter.price).length === 0) {
                delete filter.price;
            }
        }

        const pageNum = Math.max(1, parseInt(page, 10) || 1);
        const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 12));
        const skip = (pageNum - 1) * limitNum;

        const [cars, totalCars] = await Promise.all([
            Car.find(filter)
                .sort({ price: 1 })
                .skip(skip)
                .limit(limitNum)
                .lean(),
            Car.countDocuments(filter)
        ]);

        return res.status(200).json({
            success: true,
            totalCars,
            totalPages: Math.ceil(totalCars / limitNum) || 1,
            currentPage: pageNum,
            count: cars.length,
            cars
        });

    } catch (error) {
        console.error("Error in getAllCars:", error);
        return res.status(500).json({
            message: "Failed to retrieve cars from database."
        });
    }
}

async function getCarById(req, res) {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid car ID format."
            });
        }

        const car = await Car.findOne({ _id: id, isActive: true }).lean();

        if (!car) {
            return res.status(404).json({
                message: "Car not found."
            });
        }

        return res.status(200).json({
            success: true,
            car
        });

    } catch (error) {
        console.error("Error in getCarById:", error);
        return res.status(500).json({
            message: "Failed to retrieve car details."
        });
    }
}

async function searchCars(req, res) {
    try {
        const { q } = req.query;

        if (!q || typeof q !== "string" || !q.trim()) {
            return res.status(400).json({
                message: "Search query parameter 'q' is required."
            });
        }

        const sanitizedQuery = escapeRegex(q.trim());
        const searchRegex = new RegExp(sanitizedQuery, "i");

        const filter = {
            isActive: true,
            $or: [
                { carName: searchRegex },
                { brand: searchRegex },
                { model: searchRegex }
            ]
        };

        const cars = await Car.find(filter).sort({ price: 1 }).lean();

        return res.status(200).json({
            success: true,
            query: q.trim(),
            count: cars.length,
            cars
        });

    } catch (error) {
        console.error("Error in searchCars:", error);
        return res.status(500).json({
            message: "Error searching cars."
        });
    }
}

async function getCarBrands(req, res) {
    try {
        const brands = await Car.distinct("brand", { isActive: true });
        brands.sort();

        return res.status(200).json({
            success: true,
            count: brands.length,
            brands
        });

    } catch (error) {
        console.error("Error in getCarBrands:", error);
        return res.status(500).json({
            message: "Failed to retrieve car brands."
        });
    }
}

async function getCarStats(req, res) {
    try {
        const [
            totalCars,
            brands,
            electricCars,
            petrolCars,
            dieselCars,
            priceAgg
        ] = await Promise.all([
            Car.countDocuments({ isActive: true }),
            Car.distinct("brand", { isActive: true }),
            Car.countDocuments({ isActive: true, fuelType: "Electric" }),
            Car.countDocuments({ isActive: true, fuelType: "Petrol" }),
            Car.countDocuments({ isActive: true, fuelType: "Diesel" }),
            Car.aggregate([
                { $match: { isActive: true } },
                { $group: { _id: null, avgPrice: { $avg: "$price" } } }
            ])
        ]);

        const averagePrice = priceAgg.length > 0 && priceAgg[0].avgPrice
            ? Math.round(priceAgg[0].avgPrice)
            : 0;

        return res.status(200).json({
            success: true,
            stats: {
                totalCars,
                totalBrands: brands.length,
                electricCars,
                petrolCars,
                dieselCars,
                averagePrice
            }
        });

    } catch (error) {
        console.error("Error in getCarStats:", error);
        return res.status(500).json({
            message: "Failed to calculate car statistics."
        });
    }
}

module.exports = {
    getAllCars,
    getCarById,
    searchCars,
    getCarBrands,
    getCarStats
};
