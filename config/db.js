import mongoose from "mongoose";
import dotenv from "dotenv";


dotenv.config()

const ConnectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONOGO_DB)
        console.log("Database Connected")
    } catch (error) {
        console.log("Error", error)
    }
    
} 

export default ConnectDB