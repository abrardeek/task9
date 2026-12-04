
const mongoose = require("mongoose");
const Enums = require("../constants/enums");

const carSchema = new mongoose.Schema({

    brand: {
        type: String,
        required: true,
    },

    model: {
        type: String,
        required: true,
    },

    year: {
        type: Number,
        required: true,
        min: 1990,
    },

    price: {
        type: Number,
        required: true,
        min: 0,
    },

    mileage: {
        type: Number,
        required: true,
        min: 0,
    },

    fuelType: {
        type: String,
        enum: Enums.FUELTYPE,
        default: 'Petrol'
    },

    transmission: {
        type: String,
        enum: Enums.TRANSMISSION,
        default: 'Automatic'
    },

    condition: {
        type: String,
        enum: Enums.CONDITION,
        default: 'New',
    },

    color: {
        type: String,
        trim: true,
    },

    isAvailable: {
        type: Boolean,
        default: true,
    },

    isFeatured: {
        type: Boolean,
        default: false,
    },

    images: {
        type: [String],
        default: [],
    },

    description: {
        type: String,
    },

    specifications: {
        engine: {
            type: String,
            require: true
        },
        horsepower: Number,
        seats: Number

    },
    createdBy: {
        type: mongoose.Types.ObjectId,
        ref: "User",
    }

}, { timestamps: true });

const Car = mongoose.model("Car", carSchema);

module.exports = Car;
