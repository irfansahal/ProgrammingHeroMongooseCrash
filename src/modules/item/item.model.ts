import { model, Schema, type InferSchemaType } from "mongoose"

const itemSchema = new Schema({
    type : {
         type : String,
         required : true,
         enum : ["lost", "found"]
    },
    title : {
        type : String,
        required : true, 
        trim : true,
        minLength : 3,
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
        required : true
    },
    status : {
         type : String,
         enum : ["open", "returned"],
         default : "open"
    },
    manageKye : {
     type : Number,
     immutable : true,
     select : false, 
    }
},{
     timestamps : true,
});

export type ItemType = InferSchemaType<typeof itemSchema>
const itemModel = model("items", itemSchema)
export default itemModel;