# Agentic RAG Frontend

Modern React + TypeScript + TailwindCSS frontend for the Agentic RAG AI Research Assistant.

## Features

✨ **Modern Stack**
- React 18 with TypeScript
- Vite for blazing fast builds
- TailwindCSS for beautiful styling
- Lucide React for icons

🎨 **Beautiful UI**
- Glassmorphism effects
- Dark/Light theme toggle
- Smooth animations
- Responsive design

🚀 **Performance**
- Fast development with Vite HMR
- Optimized production builds
- Code splitting
- Lazy loading

## Prerequisites

- Node.js 18+ (recommended: Node.js 20+)
- npm or yarn

## Installation

1. **Install dependencies:**

```bash
cd frontend
npm install
```

2. **Configure environment (optional):**

Create a `.env` file if you need to change the API URL:

```bash
cp .env.example .env
```

Edit `.env` to set your API URL (default is `http://localhost:5000`)

## Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

**Note:** Make sure the Flask backend is running on port 5000 and the LitServe API is running on port 8000.

## Build

Build for production:

```bash
npm run build
```

The built files will be in the `dist` folder.

## Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
frontend/
├── src/
│   ├── components/       # React components
│   │   ├── Header.tsx
│   │   ├── QueryForm.tsx
│   │   ├── ResponseDisplay.tsx
│   │   ├── HistorySection.tsx
│   │   ├── StatusIndicator.tsx
│   │   └── Toast.tsx
│   ├── hooks/           # Custom React hooks
│   │   ├── useTheme.ts
│   │   ├── useToast.ts
│   │   └── useAPIHealth.ts
│   ├── types/           # TypeScript types
│   │   └── index.ts
│   ├── utils/           # Utility functions
│   │   ├── api.ts
│   │   └── export.ts
│   ├── App.tsx          # Main app component
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── index.html           # HTML template
├── package.json         # Dependencies
├── tsconfig.json        # TypeScript config
├── vite.config.ts       # Vite config
└── tailwind.config.js   # TailwindCSS config
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **Axios** - HTTP client
- **Lucide React** - Icons

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `http://localhost:5000` |

## Keyboard Shortcuts

- `Ctrl/Cmd + Enter` - Submit query
- `Ctrl/Cmd + K` - Focus input field

## API Integration

The frontend communicates with the Flask backend API running on port 5000:

- `POST /api/query` - Submit a query
- `GET /api/history` - Get query history
- `DELETE /api/history` - Clear history
- `GET /api/health` - Health check

## Deployment

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Upload the dist folder to Netlify
```

### Deploy with Docker

```dockerfile
FROM node:20-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## Troubleshooting

**Port 3000 already in use:**
- Change the port in `vite.config.ts`

**API connection errors:**
- Ensure the Flask backend is running on port 5000
- Check the `VITE_API_URL` in your `.env` file

**Build errors:**
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf node_modules/.vite`

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

