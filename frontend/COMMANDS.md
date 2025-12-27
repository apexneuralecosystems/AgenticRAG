# Frontend Commands Reference

## Installation

### Install Dependencies
```bash
cd frontend
npm install
```

### Or use Yarn
```bash
cd frontend
yarn install
```

## Development

### Start Development Server
```bash
npm run dev
# Or
yarn dev
```

The app will be available at `http://localhost:3000`

## Build

### Production Build
```bash
npm run build
# Or
yarn build
```

Build output will be in the `dist/` folder.

### Preview Production Build
```bash
npm run preview
# Or
yarn preview
```

## Linting

### Run ESLint
```bash
npm run lint
# Or
yarn lint
```

## Environment Configuration

### Create Environment File
```bash
echo "VITE_API_URL=http://localhost:5000" > .env
```

## Troubleshooting

### Clear Cache and Reinstall
```bash
rm -rf node_modules package-lock.json
npm install
```

### Clear Vite Cache
```bash
rm -rf node_modules/.vite
npm run dev
```

### Check Port Usage (if port 3000 is busy)
```bash
# macOS/Linux
lsof -i :3000

# Kill process on port 3000
kill -9 $(lsof -t -i:3000)
```

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

## Quick Start (Complete Setup)

```bash
# 1. Install dependencies
cd frontend
npm install

# 2. Start development server
npm run dev

# The frontend will be running at http://localhost:3000
# Make sure the backend API is running on http://localhost:5000
```

## Integration with Backend

The frontend expects the backend API to be running on `http://localhost:5000` by default.

To start the complete application:

**Terminal 1 - Backend API Server:**
```bash
python server.py
```

**Terminal 2 - Flask Web Server:**
```bash
python app.py
```

**Terminal 3 - React Frontend:**
```bash
cd frontend
npm run dev
```

Now you can access:
- React Frontend: http://localhost:3000
- Flask API: http://localhost:5000
- LitServe API: http://localhost:8000

