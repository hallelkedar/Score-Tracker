import express from 'express';
import errorHandler from './middlewares/errorHandler.js'
import logger from './middlewares/logger.js'
import { router as statsRouter } from './routes/stats.js';
import { router as scoresRouter} from './routes/scores.js';
import { router as leaderboardRouter} from './routes/leaderboard.js';

const app = express()

app.use(express.json())
app.use(logger)

app.use(scoresRouter)
app.use('/stats', statsRouter)
app.use('/leaderboard', leaderboardRouter)

app.use(errorHandler)
app.listen(process.env.PORT, () => {
    console.log(`App is running on port ${process.env.PORT}`);
})