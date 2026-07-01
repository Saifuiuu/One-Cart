import mongoose from "mongoose";

 export  const connectDb=async()=>{
    try {
        await mongoose.connect(process.env.DB_URL)
        console.log("connected to DataBase")
    } catch (error) {
     console.log("error while connecting to DB:",error)   
    }
}
