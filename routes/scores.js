import express from 'express';
import { scoresRepo } from '../repo/scoresRepo.js';
import { cleanEmptyValues } from '../utils/validation.js';

export const router = express.Router()

router.post('/scores', async (req, res, next) => {
    const {playerName, game, points, level, duration} = req.body
    
    if (!playerName && !game && !points) {
        const error = new Error('Required fields are missing')
        error.statusCode = 400
        return next(error)
    }
    if (isNaN(points) || points < 0) {
        const error = new Error('Points must be positive number')
        error.statusCode = 400
        return next(error)
    }

    const data = cleanEmptyValues({playerName, game, points, level, duration})
    const id = await scoresRepo.create(data)
    return res.status(201).json({success: true, data: {msg: `Score (${id}) created successfully.`}})
})

router.get('/player/:name', async (req, res, next) => {
    const {name} = req.params
    const existingPlayer = await scoresRepo.find({playerName: name})
    if (existingPlayer.length === 0) {
        const error = new Error(`Player not found`)
        error.statusCode = 404
        return next(error)
    }

    const playerProfile = await scoresRepo.getPlayerProfile(name)
    return res.json({success: true, data: playerProfile})
})

router.get('/games', async (req, res) => {
    return res.json({success: true, data: await scoresRepo.getGames()})
})