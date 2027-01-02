import type { Request , Response } from "express";
import itemService from "./item.service.ts"

const createItem = async (req : Request , res : Response) => {
    const data = req.body;
    const response = await itemService.createItem(data);
    res.send(response)
}

export const itemController = {
    createItem 
}