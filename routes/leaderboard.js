import express from 'express';
import { scoresRepo } from '../repo/scoresRepo.js';

const router = express.Router()

router.get('/global', async (req, res) => {
    const scores = await scoresRepo.getLeaderBoard({})
    return res.json({sucssess: true, data: scores})
})

router.get('/:game', async (req, res, next) => {
    const {game} = req.params
    if (!game) {
        const error = new Error(`Game is require field`)
        error.statusCode = 400
        return next(error)
    }
    const scores = await scoresRepo.getLeaderBoard({game})
    return res.json({sucssess: true, data: scores})
})