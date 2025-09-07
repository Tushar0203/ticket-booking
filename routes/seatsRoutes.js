import {Router} from 'express';
import { Auth } from '../middlewares/auth.js';
import { getAllSeatsController, bookUnreservedSeatsController, resetBookingController } from '../controllers/seatsController.js';


export const seatRouter=Router();

seatRouter.use(Auth);

seatRouter.get("/getAllSeats",getAllSeatsController);
seatRouter.post("/bookUnreservedSeats",bookUnreservedSeatsController);
seatRouter.post("/resetBooking",resetBookingController);

