import { scoresDB } from "../db/db.js";

const baseRepo = (collection) => {
  return {
    find: async (filter = {}) => {
      return await collection.find(filter).toArray();
    },
    create: async (data) => {
      data["createdAt"] = new Date();
      const result = await collection.insertOne(data);
      return result.insertedId;
    },
    update: async (filter, toUpdate) => {
      const result = await collection.findOneAndUpdate(filter, toUpdate);
      return result; // TODO : change returning
    },
    delete: async (filter) => {
      const result = await collection.deleteOne(filter);
      return result; // TODO : change returning
    },
  };
};

const collection = scoresDB.collection("scores");
export const scoresRepo = baseRepo(collection);

scoresRepo.getLeaderBoard = async (game={}) => {
  return await collection.find({game}).sort({ points: -1 }).limit(10).toArray();
};

// scoresRepo.getPlayerProfile = async (playerName) => {
//   return await collection.
// };
