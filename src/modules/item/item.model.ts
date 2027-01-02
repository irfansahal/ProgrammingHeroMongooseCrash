import { model, Schema, type InferSchemaType } from "mongoose"
import { randomBytes } from "node:crypto" 

const itemSchema = new Schema({
    type : {
         type : String,
         required : [true, "item type is required"],
         enum : {values : ["lost", "found"], message : "{VALUE} is not valid"}
    },
    title : {
        type : String,
        required : true, 
        trim : true,
        minLength : [3 , "title must be at least 3 characters"],
        maxLength : 100
    },
    description : {
         type : String,
         trim : true,
         maxLength : 500
    },
    category : {
        type : String,
        enum :['id-card', 'electronics', 'book', 'key', 'bag', 'wallet', 'other'],
        default : 'other',
        index : true 
    },
    location : {
         type : String, 
         trim : true , 
         required : true,
    },
    date : {
        type : Date,
        validate : {
            validator : (value : Date)=> value.getTime() <= Date.now(),
            message :  "invalid date"
        },
        required : true
    },
    status : {
         type : String,
         enum : ["open", "returned"],
         default : "open"
    },
    manageKye : {
     type : String,
     default : ()=> randomBytes(16).toString("hex"),
     immutable : true,
     select : false, 
    }
},{
     timestamps : true,
});

export type ItemType = InferSchemaType<typeof itemSchema>
const itemModel = model("items", itemSchema)
export default itemModel;