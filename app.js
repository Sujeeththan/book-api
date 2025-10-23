import cors from "cors";
import express from 'express';

import mongoose from 'mongoose';
import bookRoutes from './routes/bookRoutes.js';

const app = express();

// Middleware to parse JSON
app.use(express.json());
app.use(cors())

// db connection
const connectDB = async () => {
   try {
       await mongoose.connect('mongodb://127.0.0.1:27017/book_management')
        console.log("DB connect")    
} catch (error) {
        console.log(`Error: ${error}`);
};
};
connectDB();

// Use routs
app.use('/api/books', bookRoutes);

const PORT = 2000;
app.listen(PORT, () => console.log(`Server is running in http://localhost:${PORT}`));