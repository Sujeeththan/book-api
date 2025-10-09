import express from 'express';
import mongoose from 'mongoose';
import bookRoutes from './routes/bookRoutes.js';

const app = express();

// Middleware to parse JSON
app.use(express.json());

// db connection
const connectDB = async () => {
   try {
       await mongoose
        .connect('mongodb://127.0.0.1:27017/book_management')
        .then(() => console.log('DB Connected Successfully'));
} catch (error) {
        console.log(`Error: ${error}`);
        
};

};
connectDB();

// Use routs
app.use('/api/books', bookRoutes);

const PORT = 2000;
app.listen(PORT, () => console.log(`Server is running in http://localhost:${PORT}`));