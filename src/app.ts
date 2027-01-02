import express, { type ErrorRequestHandler } from "express";
import cors from "cors";
import itemRouter from "./modules/item/item.route.ts"
import mongoose from "mongoose"

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended : true }));
app.use("/api/item", itemRouter)

const errorHandler : ErrorRequestHandler = (err, req , res, next) => {
   const status = err.status || 500;
   const message = err.message || "Internal Server Error";
   let error = err
   
   if(err instanceof mongoose.Error.ValidationError){
      error = Object.values(err.errors).map((e)=>({
        field : e.path,
        message : e.message
      }))
   }

   res.status(status).send({message , error})
}
app.use(errorHandler)

app.get("/", (req , res)=>{
    res.send("Hello From Banngladesh")
})

export default app;

