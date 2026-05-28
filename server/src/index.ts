import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import plantsRouter from './routes/plants';

const app = express();
const PORT = process.env.PORT || 3001;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/plant-tracker';

app.use(cors());
app.use(express.json());

app.use('/plants', plantsRouter);

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
