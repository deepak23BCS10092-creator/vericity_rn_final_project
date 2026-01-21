# VeriCity Backend API

Node.js/Express backend for the VeriCity civic reporting application.

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Configure MongoDB connection in `.env`

4. Start server:
```bash
npm run dev
```

## Environment Variables

Required variables in `.env`:
- `PORT` - Server port (default: 3000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `MAX_REPORTS_PER_USER_PER_DAY` - Rate limit for issue reporting
- `MIN_VERIFICATIONS_FOR_CONFIRMATION` - Threshold for confirmed status

## API Documentation

See main README.md for complete API endpoint documentation.

## Database Setup

The application uses MongoDB with GeoJSON for geospatial queries. The Issue model automatically creates a 2dsphere index for location-based searches.

## File Uploads

Images are stored locally in the `uploads/` directory. For production, integrate with Firebase Storage or AWS S3.

## Production Deployment

1. Set `NODE_ENV=production` in environment
2. Use a process manager like PM2
3. Set up proper MongoDB replica set
4. Configure reverse proxy (nginx)
5. Enable HTTPS
6. Set up proper logging
