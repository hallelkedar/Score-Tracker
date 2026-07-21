import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URI)

const connectToDB = (dbName) => {
    try {
        return await client.connect(dbName)
    } catch (error) {
        console.error(error)
    }
}
export const scoresDB = connectToDB('scores')
