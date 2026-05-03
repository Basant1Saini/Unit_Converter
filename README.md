# Unit Converter

A full-stack unit conversion web app built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Tech Stack

| Layer     | Technology          | Version  |
|-----------|---------------------|----------|
| Frontend  | React + Vite        | React 18 |
| Backend   | Node.js + Express   | Node 18+ |
| Database  | MongoDB + Mongoose  | v7+      |
| Dev Tools | Nodemon, ESLint     | –        |

## Features

- Convert units across 5 categories: Length, Weight, Temperature, Volume, Speed
- Real-time conversion on input change
- Conversion history saved to MongoDB with timestamps
- Delete individual history entries
- Responsive UI built with React
- RESTful API with input validation and error handling

## Supported Units

| Category    | Units                                      |
|-------------|--------------------------------------------|
| Length      | mm, cm, m, km, inch, foot, yard, mile      |
| Weight      | mg, g, kg, lb, oz, ton                     |
| Temperature | Celsius, Fahrenheit, Kelvin                |
| Volume      | ml, l, cup, pint, quart, gallon            |
| Speed       | m/s, km/h, mph, knot                       |

## Project Structure

```
Unit_Converter/
├── client/                  # React frontend (Vite)
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── Converter.jsx
│       │   └── History.jsx
│       ├── App.jsx
│       └── main.jsx
├── server/                  # Node/Express backend
│   ├── models/
│   │   └── Conversion.js    # Mongoose schema
│   ├── routes/
│   │   └── convert.js       # API routes
│   └── index.js             # Entry point
├── .env
└── package.json
```

## Prerequisites

- Node.js v18+
- npm v9+
- MongoDB v6+ (local) or a [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/your-username/unit-converter.git
cd unit-converter
```

### 2. Setup environment variables

Create a `.env` file in the `server/` directory:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/unit_converter
```

For MongoDB Atlas, replace `MONGO_URI` with your connection string:

```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/unit_converter
```

### 3. Install dependencies

```bash
# Backend
cd server && npm install

# Frontend
cd ../client && npm install
```

### 4. Run the app

```bash
# Start backend (from server/)
npm run dev

# Start frontend (from client/) — in a separate terminal
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## API Endpoints

| Method | Endpoint         | Description              |
|--------|------------------|--------------------------|
| POST   | /api/convert     | Perform a conversion     |
| GET    | /api/history     | Get all conversion history |
| DELETE | /api/history/:id | Delete a history entry   |

### POST /api/convert

Request body:
```json
{
  "category": "Length",
  "fromUnit": "km",
  "toUnit": "mile",
  "value": 10
}
```

Response:
```json
{
  "result": 6.2137,
  "id": "64f1a2b3c4d5e6f7a8b9c0d1"
}
```

### GET /api/history

Response:
```json
[
  {
    "_id": "64f1a2b3c4d5e6f7a8b9c0d1",
    "category": "Length",
    "fromUnit": "km",
    "toUnit": "mile",
    "value": 10,
    "result": 6.2137,
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
]
```

## Key Dependencies

### Backend (`server/package.json`)

| Package  | Purpose                  |
|----------|--------------------------|
| express  | HTTP server & routing    |
| mongoose | MongoDB ODM              |
| dotenv   | Environment variables    |
| cors     | Cross-origin requests    |
| nodemon  | Auto-restart on changes  |

### Frontend (`client/package.json`)

| Package | Purpose                  |
|---------|--------------------------|
| react   | UI library               |
| axios   | HTTP requests to API     |
| vite    | Dev server & bundler     |

## Scripts

| Location | Command         | Description           |
|----------|-----------------|-----------------------|
| server/  | `npm run dev`   | Start with nodemon    |
| server/  | `npm start`     | Start without nodemon |
| client/  | `npm run dev`   | Start Vite dev server |
| client/  | `npm run build` | Production build      |
| client/  | `npm run preview` | Preview production build |

## Troubleshooting

- **MongoDB connection error** – Ensure MongoDB is running locally (`mongod`) or your Atlas URI is correct in `.env`
- **CORS error** – Confirm the backend has `cors` middleware enabled and the frontend proxy is set in `vite.config.js`
- **Port conflict** – Change `PORT` in `.env` and update the frontend API base URL accordingly

## License

MIT
