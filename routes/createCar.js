import express from 'express';
import Car from '../models/carModel.js'; // Make sure your model file is named carModel.js

const router = express.Router();

router.post('/', async (req, res) => {
  const { make, model, year, price, isAvailable, mileage, fuelType } = req.body;

  try {
    const newCar = new Car({
      make,
      model,
      year,
      price,
      isAvailable,
      mileage,
      fuelType
    });

    const savedCar = await newCar.save();
    res.status(201).json(savedCar);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
