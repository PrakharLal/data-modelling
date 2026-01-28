import mongoose from "mongoose"

const orderIdSchema=new mongoose.Schema(
  {
    productId:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"product"
    },
    quantity:{
      type:Number,
      required:true
    }
  })

const orderSchema=new mongoose.Schema(
  {
    orderPrice:{
      type:Number,
      required:true
    },
    customer:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"User"
    },
    orderItems:{
      type:[orderIdSchema]
    }
   
  },{timestamps:true})
export const order = mongoose.model("order", orderSchema)