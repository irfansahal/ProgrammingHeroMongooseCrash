import mongoose from "mongoose";
import app from "./app.ts";
import env from "./config/env.ts"

const PORT = process.env.PORT || 5000;

const server = async () => {

    try{ 
     await mongoose.connect(`${env.database_url}`);
      console.log("You successfully connected to MongoDB!");
      app.listen(env.port , ()=>{
      console.log(`Server is running on port ${env.port}`)
     })
    }catch(err){

    }

}
server();