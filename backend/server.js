import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import adminRouter from './routes/adminRoute.js'
import workerRouter from './routes/workerRoute.js'
import userRouter from './routes/userRoute.js'
import dotenv from 'dotenv'
import paymentRouter from './routes/paymentRoute.js'

dotenv.config()

// app config
const app = express()
const port = process.env.PORT || 4000
connectDB()
connectCloudinary()

// middlewares
app.use(express.json())
app.use(cors())

// api endpoints
app.use('/api/admin',adminRouter)
app.use('/api/worker',workerRouter)
app.use('/api/user',userRouter)
app.use('/api/payment',paymentRouter)


app.get('/',(req,res)=>{
    res.send('API WORKING Great')
})

app.listen(port, ()=> console.log("Server Started",port))