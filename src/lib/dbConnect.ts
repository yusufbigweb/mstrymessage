import mongoose from "mongoose";

type ConnectionOdject = {
    isConnected?: number
}

const connection: ConnectionOdject = {}

async function dbConnect(): Promise<void>{
    if(connection.isConnected){
        console.log("Alredy is Connected to database")
        return
    }

    try{
        const db =await mongoose.connect(process.env.MONGODB_URL || "", {})
        connection.isConnected = db.connections[0].readyState

        console.log("DB connection sucessfully")
    }catch(error){
        
        console.log("DB connection Failed", error)
        process.exit()
    }
}

export default dbConnect