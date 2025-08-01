import mongoose from "mongoose";

const carSchema = new mongoose.Schema({
  make: {
    type: String,
    required: [true, 'Car make is required'],
    trim: true,
  },
  model: {
    type: String,
    required: [true, 'Car model is required'],
    trim: true,
  },
  year: {
    type: Number,
    required: [true, 'Manufacture year is required'],
    min: [1886, 'Year must be after 1886'], // First modern car year
    max: [new Date().getFullYear(), 'Year cannot be in the future']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative']
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  mileage: {
    type: Number,
    required: true,
    min: [0, 'Mileage cannot be negative']
  },
  fuelType: {
    type: String,
    enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid'],
    required: [true, 'Fuel type is required']
  },
  dateAdded: {
    type: Date,
    default: Date.now
  }
});

const Car = mongoose.model("Car", carSchema);
export default Car;
