import express from 'express';
import Car from '../models/carModel.js';

const router = express.Router();

router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { make, model, year, price, isAvailable, mileage, fuelType } = req.body;

  try {
    const updatedCar = await Car.findByIdAndUpdate(
      id,
      { make, model, year, price, isAvailable, mileage, fuelType },
      { new: true, runValidators: true }
    );

    if (!updatedCar) {
      return res.status(404).json({ message: 'Car not found' });
    }

    res.status(200).json(updatedCar);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
