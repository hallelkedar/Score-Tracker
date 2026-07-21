import express from 'express';
import { scoresRepo } from '../repo/scoresRepo.js';

export const router = express.Router()

router.get('/global', async (req, res) => {
    const scores = await scoresRepo.getLeaderBoard()
    return res.json({sucssess: true, data: scores})
})

router.get('/:game', async (req, res) => {
    const {game} = req.params
    const scores = await scoresRepo.getLeaderBoard(game)
    return res.json({sucssess: true, data: scores})
})