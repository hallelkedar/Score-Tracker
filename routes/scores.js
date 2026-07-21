import express from 'express';
import { scoresRepo } from '../repo/scoresRepo.js';
import { cleanEmptyValues } from '../utils/validation.js';

const router = express.Router()

router.post('/scores', (req, res, next) => {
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

router.get('/player:name', (req, res, next) => {
    const {playerName} = req.params
    if (!playerName) {
        const error = new Error(`Player name is require field.`)
        error.statusCode = 400
        return next(error)
    }
    if (await scoresRepo.find({playerName}).length === 0) {
        const error = new Error(`Player not found`)
        error.statusCode = 404
        return next(error)
    }

    const playerProfile = await scoresRepo.getPlayerProfile()
    return res.json({success: true, data: playerProfile})
})

router.get('/games', (req, res) => {
    return res.json({success: true, data: await scoresRepo.getGames()})
})