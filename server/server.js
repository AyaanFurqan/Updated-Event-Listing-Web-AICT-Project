import express from "express"
import cors from 'cors'
import connectDB from './config/config.js'
import 'dotenv/config'
import router from './routes/eventRoutes.js'
// app config
const app = express()
const port = '3000'

connectDB().then(() => {
    console.log("Database connected successfully");
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });

}).catch((err) => {
    console.log("Database connection failed", err);
});

// middlewares
app.use(express.json())
app.use(cors({
    origin: true,
    credentials: true
}))

// API Endpoints
app.use('/api/events', router)







