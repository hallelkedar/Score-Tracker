import express from 'express';
import { scoresRepo } from '../repo/scoresRepo.js';

const router = express.Router()

router.get('/', async (req, res) => {
    const stats = await scoresRepo.getStats()
    return res.json({success: true, data: stats})
})