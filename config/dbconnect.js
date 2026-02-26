const mongoose=require("mongoose");

const connectDB=async()=>{
    try{
        let result=await mongoose.connect(process.env.DB_URI);
        console.log("data is connected")
    } catch (error) {
console.log(error);
console.log("not connected")
    }
}

module.exports=connectDB;