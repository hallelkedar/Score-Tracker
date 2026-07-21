import { scoresDB } from "../db/db.js";
import { getMostCommon } from './utils/counter.js'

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
      const result = await collection.findOneAndDelete(filter);
      return result; // TODO : change returning
    },
  };
};

const collection = scoresDB.collection("scores");
export const scoresRepo = baseRepo(collection);

scoresRepo.getLeaderBoard = async (game = {}) => {
  return await collection
    .find({ game })
    .sort({ points: -1 })
    .limit(10)
    .toArray();
};

scoresRepo.getPlayerProfile = async (playerName) => {
    const scores = await collection
      .find()
      .toArray()
    const playerScore = scores.filter(score => score.playerName === playerName)

    return {
    allScores: playerScore,
    bestPerGame: Object.values(
        scores.reduce((acc, current) => {
            const {game, points} = current

            if (!acc[game] || points > acc[game].best) {
                acc[game] = {game, best: points}
            }
            return acc
        }, {})
    )
  };
};

scoresRepo.getStats = async () => {
    const scores = await collection
      .find()
      .toArray()
    const games = await collection.find({}, {game: 1})
    
    return {
        bestScore: await collection
          .find({}, {playerName: 1, points: 1, game: 1})
          .sort({points: -1})
          .limit(1),
        scoreCount: await collection.countDocuments(),
        mostPopularGame: getMostCommon(games, 'game'),
        averageScore: ((scores.reduce((acc, score) => acc + score.points)) / scores.length).toFixed(2)
        
    }
}

scoresRepo.getGames = async () => {
    return await collection.distinct('game')
}