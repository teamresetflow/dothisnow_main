# DoThisNow

Electron desktop app for habit tracking, health metrics, and productivity with AI-powered insights.

## Tech Stack

- React 18 + Tailwind CSS + Zustand
- Electron 28
- Express.js + SQLite3

## Quick Start

```bash
# Install
npm install

# Setup environment
cp .env.example .env
# Edit .env and change JWT_SECRET

# Run
npm start
```

Backend: http://localhost:3001  
Frontend: http://localhost:3000

## Requirements

- Node.js v16 or v20 LTS
- Windows: Visual Studio Build Tools

## Project Structure

```
backend/
├── server.js           # Express app + middleware
├── database.js         # SQLite initialization
├── middleware/
│   └── auth.js         # JWT authentication (ready)
└── routes/
    ├── habits.js       # Habit CRUD + completions
    ├── healthLogs.js   # Health metrics tracking
    ├── hydration.js    # Water intake logging
    ├── breaks.js       # Break activity tracking
    ├── goals.js        # Goal management
    ├── gamification.js # XP, levels, achievements
    └── sessions.js     # Focus session tracking

src/
  ├── pages/      # React components
  ├── services/   # API clients
  ├── store/      # Zustand state
  └── utils/      # AI utilities

electron.js       # Electron main process
```

## Commands

```bash
npm start              # Start dev server
npm run electron:dev   # Launch Electron app
npm run verify         # Check installation
npm run build          # Production build
```

## API Endpoints

- `/api/habits` - Habit tracking
- `/api/health-logs` - Health metrics
- `/api/hydration` - Water intake
- `/api/goals` - Goal management
- `/api/gamification` - XP and achievements
- `/api/profile` - User profile

## Troubleshooting

**sqlite3 errors:**
```bash
npm rebuild sqlite3
```

**Port in use:**
Change `PORT` in `.env`

**Complete reset:**
```bash
rm -rf node_modules package-lock.json
npm install
```

## License

MIT
