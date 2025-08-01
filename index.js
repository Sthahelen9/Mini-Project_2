import express from 'express';
import connectDB from './config/dbConnection.js';
import createCar from './routes/createCar.js';
import updateCar from './routes/updateCar.js';
import deleteCar from './routes/deleteCar.js';
import readCar from './routes/readCar.js';


const app = express();
const PORT = process.env.PORT || 3004;

// connecting to the database
connectDB();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Use the api calls to check!');
});

app.use('/api/cars', createCar, readCar, updateCar, deleteCar);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});