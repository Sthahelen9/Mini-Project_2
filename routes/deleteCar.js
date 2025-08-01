import express from 'express';
import Car from '../models/carModel.js';

const router = express.Router();

router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const deletedCar = await Car.findByIdAndDelete(id);

    if (!deletedCar) {
      return res.status(404).json({ message: 'Not found.' });
    }

    res.status(200).json({ message: 'Car deleted.' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
