import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './Routes/auth.js';
import notesRoutes from './Routes/notes.js';

dotenv.config();


connectDB();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;


app.use('/api/users', authRoutes);
app.use('/api/notes', notesRoutes);


app.listen(PORT , () => {
    console.log(`server is running on port ${PORT}`)
})

// {
//     "username":"Alexi10",
//     "email":"alexi62@gmail.com",
//     "password": "123456"
//    }