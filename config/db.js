import mongoose from "mongoose";

const connectDB = async()=>{
    try {
        mongoose.connection.on("connected", ()=>{
            console.log("Connected to MongoDB")
        })
        let mongodbURI = process.env.MONGO_URI
        const projectName = 'resume_builder'
        if(!mongodbURI){
            throw new Error("MongoDB URI environment variable not set")
        }
        await mongoose.connect(mongodbURI)
        
    } catch (error) {
        console.error("Error connecting to MongoDB", error.message)
        
    }
}

export default connectDB;