import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URI)

const connectToDB = async (dbName) => {
    try {
        await client.connect()
        return await client.db(dbName)
    } catch (error) {
        console.error(error)
    }
}
export const scoresDB = await connectToDB('scores_tracks')
