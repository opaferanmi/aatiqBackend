# Luxury Antiques Backend API

Standalone Express + TypeScript + MongoDB + Redis backend.

## Quick start

```bash
cd backend
cp .env.example .env   # fill in your values
npm install
npm run dev            # development with hot reload
npm run build && npm start  # production
```

Requires:
- Node.js 18+
- MongoDB (local or Atlas)
- Redis (local or cloud)
- Gmail/SMTP credentials for email
- Cloudinary account (optional, for uploads)

## Structure
See `src/` — follows the pattern: routes → controllers → services → repositories → models.

## API base
All endpoints are under `/api/v1`. See `src/routes/index.ts` for the full list.
