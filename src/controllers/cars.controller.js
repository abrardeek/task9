const Car = require("../models/Car");
const collection = require("../utils/collection");
class carsController {
    getAllCars = async (req, res) => {

        const limit = 9;
        const page = +req.query.page || 1;

        const { page: p, search, sort, ...filtter } = req.query;
        let cars = await Car.find(filtter);

        if (search) {
            cars = cars.filter(car => {
                return(
                car.brand.toLowerCase().includes(search.toLowerCase()) ||
                    car.model.toLowerCase().includes(search.toLowerCase()) ||
                    car.description.toLowerCase().includes(search.toLowerCase())
                )
            })

        }
        if (sort) {
            if (sort == "newest")
                cars = cars.sort((a, b) => a.year - b.year)
            else if (sort == "price_asc")
                cars = cars.sort((a, b) => a.price - b.price)
            else
                cars = cars.sort((a, b) => a.price - b.price)
        }

        const total = cars.length;
        const pages = Math.ceil(total / limit);
        const skip = (page - 1) * limit;
        cars = cars.slice(skip, skip + limit)
        res.status(200).json({
            success: true,
            message: "Cars fetched successfully",
            data: cars,
            time: new Date(),
            
            pagination: {
                total,
                page,
                pages,
                limit,
            }

        })
    }
    getFeaturedCars = async (req, res) => {
        const car = await Car.find({ isFeatured: true })
        res.status(200).json(collection.success("Featured cars fetched successfully", car))
    }
    getCarById = async (req, res) => {
        const id = req.params.id;

        const car = await Car.findById(id);
        if (!car) return res.status(404).json(collection.error("Car not found"))
        res.status(200).json(collection.success("Car fetched successfully", car))

    }
    createCar = async (req, res) => {
         const _id=req._user._id;
        const { brand, model, year, price, mileage ,fuelType, transmission,color} = req.body;
        const car = await Car.create({ brand, model, year, price,
             mileage ,fuelType, transmission,color,  createdBy:_id})
        res.status(201).json(collection.success("Car created successfully", car))

    }
    updateCar = async (req, res) => {
        const id = req.params.id;
       
        const { price, specifications: { engine, horsepower, seats } } = req.body;
        const car = await Car.findById(id)
        if (!car) return res.status(404).json(collection.error("Car not found"))
        car.price = price || car.price

        car.specifications.engine = engine || car.specifications.engine;
        car.specifications.horsepower = horsepower || car.specifications.horsepower;
        car.specifications.seats = seats || car.specifications.seats;
        await car.save();
        res.status(200).json(collection.success("Car updated successfully", car))
    }
    deleteCar = async (req, res) => {
        const id = req.params.id;
        const car = await Car.findById(id)
        if (!car) return res.status(404).json(collection.error("Car not found"))
        await Car.findByIdAndDelete(id)
        res.status(200).json({
            message: "Car is Deleted"
        })

    }
    updateCarAvailability = async (req, res) => {
        const id = req.params.id;
        const { isAvailable } = req.body;
        const car = await Car.findById(id)
        if (!car) return res.status(404).json(collection.error("Car not found"))
        car.isAvailable = isAvailable
        await car.save();
        return res.status(200).json(collection.success("Car availability status updated successfully",car))
    }

}
module.exports = new carsController()