import itemModel, { type ItemType } from "./item.model.ts"

const createItem = async (payload : ItemType) => {
    const item = await itemModel.create(payload);
    const { manageKye , ...data } = item.toObject();
    return{
         manageKye,
         data
    }
 }

 export default {
    createItem
 }