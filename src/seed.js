
require("dotenv").config();
const Car = require("./models/Car");
const mongoose = require("mongoose");
const User = require("./models/User");
const hashService = require("./utils/hashService");
const connect = require("./config/db");


const createAdmin = async () => {
  
    console.log("CONNECTED DATABASE:", mongoose.connection.name);

    const name = process.env.ADMIN_NAME;
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    console.log("ADMIN NAME:", name);
    console.log("ADMIN EMAIL:", email);
    console.log("PASSWORD EXISTS:", !!password);

    const admin = await User.findOne({ role: "admin" });

    if (admin) {
        console.log("ADMIN ALREADY EXISTS:", admin.email);
        return;
    }

    const data = {
        name,
        email,
        password: await hashService.hash(password),
        role: "admin"
    };

    const newAdmin = await User.create(data);

    console.log("ADMIN CREATED:", newAdmin._id);
};


const createCars = async () => {
   
    const cars = [
        {
            brand: "BMW",
            model: "320i",
            year: 2023,
            price: 35000,
            mileage: 15000,
            fuelType: "Petrol",
            transmission: "Automatic",
            condition: "Used",
            color: "Black",
            isAvailable: true,
            isFeatured: true,
            images: [],
            description: "BMW 320i with a sporty design, excellent performance, and premium interior.",
            specifications: {
                engine: "2.0L Turbocharged",
                horsepower: 184,
                seats: 5
            }
        },
        {
            brand: "Mercedes-Benz",
            model: "C200",
            year: 2024,
            price: 45000,
            mileage: 5000,
            fuelType: "Petrol",
            transmission: "Automatic",
            condition: "Used",
            color: "White",
            isAvailable: true,
            isFeatured: true,
            images: [],
            description: "Mercedes-Benz C200 offering luxury, comfort, and advanced technology.",
            specifications: {
                engine: "1.5L Turbocharged",
                horsepower: 204,
                seats: 5
            }
        },
        {
            brand: "Toyota",
            model: "Camry",
            year: 2025,
            price: 32000,
            mileage: 0,
            fuelType: "Hybrid",
            transmission: "Automatic",
            condition: "New",
            color: "Silver",
            isAvailable: true,
            isFeatured: false,
            images: [],
            description: "Brand new Toyota Camry Hybrid with excellent fuel efficiency and modern features.",
            specifications: {
                engine: "2.5L Hybrid",
                horsepower: 225,
                seats: 5
            }
        }
    ];

    await Car.insertMany(cars);
};

const seed = async () => {
    try {
        await connect();

        await createAdmin();
        console.log("ADMIN CREATED");

        await createCars();
        console.log("CARS CREATED");

    } catch (err) {
        console.log("SEED ERROR:", err.message);
    } finally {
        console.log("THE END");
        process.exit();
    }
};

seed();

