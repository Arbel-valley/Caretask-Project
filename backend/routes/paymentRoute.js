import express from 'express';
import { createTripayTransaction } from '../controllers/paymentController.js';

const paymentRouter = express.Router();

// POST /api/payment
paymentRouter.post('/', createTripayTransaction);



export default paymentRouter;
