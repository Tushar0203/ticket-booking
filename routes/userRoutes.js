import {Router} from 'express';
import { userLoginController, userSignupController } from '../controllers/userController.js';

export const userRouter=Router();

userRouter.post("/signup",userSignupController);
userRouter.post("/login",userLoginController);
