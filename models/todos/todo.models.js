import mongoose from "mongoose"
const todoSchema=new mongoose.Schema(
  {
    content:{
      type:String,
      required:true
    },
    complete:{
      type:Boolean,
      default:false

    },
    createdBy:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"User" //Object referencing(ref name must be same in both the places)
    },
    subtodo:[
      {
        type:mongoose.Schema.Types.ObjectId,
        ref:"subtodo"
      }//Array of subtodo
    ]

    
  },{timestamps:true})
export const Todo=mongoose.model("Todo",todoSchema)