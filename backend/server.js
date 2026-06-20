import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './Routes/auth.js';
import notesRoutes from './Routes/notes.js';
import cors from 'cors';

dotenv.config();


connectDB();

const app = express();
app.use(express.json());
app.use(cors()); // we are using cors middleware to allow cross origin requests from the frontend to the backend. We are using this because our frontend and backend are running on different ports and we want to allow the frontend to make requests to the backend. We can also specify the origin in the cors middleware like this app.use(cors({ origin: 'http://localhost:3000' })) but we are allowing all origins for now.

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