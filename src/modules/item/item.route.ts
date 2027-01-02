import { Router } from "express"
import { itemController } from "./item.controller.ts";

const itemRouter = Router();

itemRouter.post("/", itemController.createItem);

export default itemRouter;