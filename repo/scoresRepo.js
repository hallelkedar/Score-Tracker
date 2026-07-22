import { scoresDB } from "../db/db.js";
import { getMostCommon } from "../utils/counter.js";

const baseRepo = (collection) => {
  return {
    find: async (filter = {}) => {
      return collection.find(filter).toArray();
    },
    create: async (data) => {
      const entityToInsert = {
        ...data,
        createdAt: new Date(),
      };
      const result = await collection.insertOne(entityToInsert);
      return result.insertedId;
    },
    update: async (filter, toUpdate) => {
      const updateDoc = Object.keys(toUpdate).some((key) => key.startsWith("$"))
        ? toUpdate
        : { $set: toUpdate };

      const result = await collection.findOneAndUpdate(filter, updateDoc, {returnDocument: "after"});
      return result;
    },
    delete: async (filter) => {
      return collection.findOneAndDelete(filter);
    },
  };
};

const collection = scoresDB.collection("scores");
export const scoresRepo = baseRepo(collection);

scoresRepo.getLeaderBoard = async (gameName) => {
  const filter = gameName ? {game: gameName} : {}
    return collection
    .find(filter)
    .sort({ points: -1 })
    .limit(10)
    .toArray();
};

scoresRepo.getPlayerProfile = async (playerName) => {
  const scores = await collection.find().toArray();
  const playerScore = scores.filter((score) => score.playerName === playerName);

  return {
    allScores: playerScore,
    bestPerGame: Object.values(
      scores.reduce((acc, current) => {
        const { game, points } = current;

        if (!acc[game] || points > acc[game].best) {
          acc[game] = { game, best: points };
        }
        return acc;
      }, {}),
    ),
  };
};

scoresRepo.getStats = async () => {
  const scores = await collection.find().toArray();
  const games = await collection.find({}, { game: 1 }).toArray();

  return {
    bestScore: await collection
      .find({}, { playerName: 1, points: 1, game: 1 })
      .sort({ points: -1 })
      .limit(1)
      .toArray(),
    scoresCount: await collection.countDocuments(),
    mostPopularGame: getMostCommon(games, "game"),
    averageScore: (
      scores.reduce((acc, score) => acc + score.points, 0) / scores.length
    ).toFixed(2),
  };
};

scoresRepo.getGames = async () => {
  return await collection.distinct("game");
};
