# Score Tracker

A lightweight Node.js/Express backend for tracking scores in retro arcade games (Tetris, Snake, Space Invaders, and more). Players submit results, and the API returns live leaderboards, per-player profiles, and aggregate stats — all backed by MongoDB.

## Features

- **Submit scores** for any game, with basic validation
- **Leaderboards** — top 10 scores globally or per game
- **Player profiles** — full score history plus best score per game
- **Global stats** — highest score ever, total submissions, most popular game, average score
- **Game list** — distinct list of games that have recorded scores
- Simple middleware stack: request logging and centralized error handling

## Tech Stack

- [Express](https://expressjs.com/) 5
- [MongoDB Node.js driver](https://www.mongodb.com/docs/drivers/node/current/) (native driver, no ODM)
- ES Modules (`"type": "module"`)

## Project Structure

```
score-tracker/
├── app.js                     # App entry point & route wiring
├── db/
│   └── db.js                  # MongoDB connection setup
├── middlewares/
│   ├── errorHandler.js        # Centralized error handling
│   └── logger.js               # Request logging
├── repo/
│   └── scoresRepo.js          # Data access layer for the scores collection
├── routes/
│   ├── scores.js               # Score submission, player lookup, game list
│   ├── leaderboard.js          # Global & per-game leaderboards
│   └── stats.js                # Aggregate statistics
├── utils/
│   ├── counter.js               # Helper for finding the most common value
│   └── validation.js           # Helper for cleaning empty fields
└── package.json
```

## Getting Started

### Prerequisites

- Node.js (with ES Modules support)
- A MongoDB instance (e.g. a free [MongoDB Atlas](https://cloud.mongodb.com) cluster)

### Installation

```bash
git clone https://github.com/hallelkedar/Score-Tracker.git
cd Score-Tracker
npm install
```

### Configuration

Create a `.env` file (or otherwise set these environment variables) in the project root:

```
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/score-tracker
PORT=3000
```

### Run

```bash
node app.js
```

The server starts on the port defined by `PORT`, and connects to the `scores_tracks` database.

## API Reference

### Submit a score

`POST /scores`

Request body:

```json
{
  "playerName": "neria",
  "game": "tetris",
  "points": 9500,
  "level": 7,
  "duration": 120
}
```

- `playerName`, `game`, and `points` are required.
- `points` must be a non-negative number.
- `level` and `duration` are optional.

Response:

```json
{
  "success": true,
  "data": { "msg": "Score (<id>) created successfully." }
}
```

### Get a player's profile

`GET /player/:name`

Returns the player's full score history and their best score in each game.

```json
{
  "success": true,
  "data": {
    "allScores": [ ... ],
    "bestPerGame": [
      { "game": "tetris", "best": 9500 }
    ]
  }
}
```

### List all games

`GET /games`

Returns a de-duplicated list of game names that have recorded scores.

### Global leaderboard

`GET /leaderboard/global`

Returns the top 10 scores across all games.

### Per-game leaderboard

`GET /leaderboard/:game`

Returns the top 10 scores for the specified game.

### Stats

`GET /stats`

Returns aggregate statistics:

- Highest score ever recorded (player, game, points)
- Total number of scores submitted
- Most popular game (most submissions)
- Average score across all games

## Example Usage

```bash
# Submit a score
curl -X POST localhost:3000/scores \
  -H "Content-Type: application/json" \
  -d '{"playerName":"neria","game":"tetris","points":9500,"level":7}'

# View the leaderboard for a game
curl localhost:3000/leaderboard/tetris

# View global stats
curl localhost:3000/stats
```

## License

ISC