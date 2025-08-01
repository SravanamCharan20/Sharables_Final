import express from 'express';
import dotenv from 'dotenv';
import { MongoDB } from './connections/db.js';

dotenv.config();
const app = express();


// DB Connection
await MongoDB();



//Middleaware
app.use(express.json());



//Routes
app.get('/test',(req,res) => {
    res.send("Backend is Working");
})



//PORT
const port = process.env.PORT;
app.listen(port,()=>{
    console.log(`PORT is running at ${port}`);
})


