const mongoose = require("mongoose");

const carImageSchema = new mongoose.Schema(
    {
        url: {
            type: String,
            required: true,
            trim: true
        },
        caption: {
            type: String,
            default: ""
        },
        source: {
            type: String,
            default: ""
        },
        attribution: {
            type: String,
            default: ""
        }
    },
    { _id: false }
);

const carSchema = new mongoose.Schema(
    {
        carName: {
            type: String,
            required: [true, "Car name is required"],
            trim: true
        },
        brand: {
            type: String,
            required: [true, "Brand is required"],
            trim: true
        },
        model: {
            type: String,
            required: [true, "Model is required"],
            trim: true
        },
        manufacturingYear: {
            type: Number,
            required: [true, "Manufacturing year is required"],
            min: [1900, "Year must be valid"],
            max: [new Date().getFullYear() + 2, "Year cannot be too far in future"]
        },
        description: {
            type: String,
            trim: true
        },
        bodyType: {
            type: String,
            enum: ["SUV", "Sedan", "Hatchback", "Coupe", "Convertible", "MPV", "Pickup"],
            required: [true, "Body type is required"]
        },
        fuelType: {
            type: String,
            enum: ["Petrol", "Diesel", "Electric", "Hybrid", "CNG"],
            required: [true, "Fuel type is required"]
        },
        transmission: {
            type: String,
            enum: ["Manual", "Automatic"],
            required: [true, "Transmission is required"]
        },
        price: {
            type: Number,
            required: [true, "Price in INR is required"],
            min: [0, "Price must be positive"]
        },
        engineCapacity: {
            type: Number,
            default: null // nullable for electric vehicles
        },
        power: {
            type: Number, // in bhp
            min: [0, "Power must be positive"]
        },
        torque: {
            type: Number, // in Nm
            min: [0, "Torque must be positive"]
        },
        mileage: {
            type: Number,
            min: [0, "Mileage must be positive"]
        },
        mileageUnit: {
            type: String,
            default: "kmpl"
        },
        topSpeed: {
            type: Number, // in km/h
            min: [0, "Top speed must be positive"]
        },
        seatingCapacity: {
            type: Number,
            default: 5
        },
        driveType: {
            type: String,
            enum: ["FWD", "RWD", "AWD", "4WD"],
            default: "FWD"
        },
        features: {
            type: [String],
            default: []
        },
        colors: {
            type: [String],
            default: []
        },
        images: {
            type: [carImageSchema],
            default: []
        },
        specificationSource: {
            type: String,
            trim: true,
            default: "Manufacturer Official Specification"
        },
        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

// Indexes
carSchema.index({ brand: 1 });
carSchema.index({ fuelType: 1 });
carSchema.index({ bodyType: 1 });
carSchema.index({ price: 1 });

// Compound unique index using brand, model and manufacturing year
carSchema.index({ brand: 1, model: 1, manufacturingYear: 1 }, { unique: true });

const Car = mongoose.model("Car", carSchema);

module.exports = Car;
