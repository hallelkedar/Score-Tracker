import express from 'express';
import errorHandler from './middlewares/errorHandler.js'
import logger from './middlewares/logger.js'

const app = express()

app.use(express.json())
app.use(logger)

// ROUTERS HERE

app.use(errorHandler)
app.listen(process.env.PORT, () => {
    console.log(`App is running on port ${PORT}`);
})