import {Router} from 'express';
import { userRouter } from './userRoutes.js';
import { seatRouter } from './seatsRoutes.js';

export const mainRouter=Router();

mainRouter.use("/user",userRouter);
mainRouter.use("/seats",seatRouter);

