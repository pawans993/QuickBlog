import express from 'express'
import 'dotenv/config'
import cors from 'cors'

import adminRouter from './routes/adminRoutes.js';
import blogRouter from './routes/blogRoutes.js';

import connectDB from './configs/db.js';


const app=express();

await connectDB();

//Middlewares

app.use(cors());
app.use(express.json());

app.use('/api/admin',adminRouter);
app.use('/api/blog',blogRouter);


app.get('/', (req, res) => {
  res.send("Api is working");
});

const PORT=3000;

app.listen(PORT,()=>{
  console.log('server is running on port'+PORT);
})

