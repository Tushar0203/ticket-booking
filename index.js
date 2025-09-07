import express from 'express';
import { mainRouter } from './routes/routes.js';
import { PORT } from './config.js';
import cors from "cors";

const App=express();

App.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true, 
}));

App.use(express.json());
App.use(express.urlencoded({extended:true}))

App.use("/api/v1",mainRouter);

const Port=PORT || 3000;

App.listen(Port, ()=>{
    console.log("App is listening on "+ PORT);
})