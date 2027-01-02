import express from "express";
import cors from "cors";
import itemRouter from "./modules/item/item.route.ts"

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended : true }));
app.use("/api/item", itemRouter)

app.get("/", (req , res)=>{
    res.send("Hello From Banngladesh")
})

export default app;

