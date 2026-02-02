process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-secret-key';
process.env.JWT_EXPIRE = '7d';

process.env.DB_HOST = process.env.DB_HOST || 'postgres';
process.env.DB_PORT = process.env.DB_PORT || '5432';
process.env.DB_NAME = process.env.DB_NAME || 'valorant_tracker';
process.env.DB_USER = process.env.DB_USER || 'valorant_user';
process.env.DB_PASSWORD = process.env.DB_PASSWORD || 'ValorantTracker2024!';

process.env.PORT = process.env.PORT || '5000';
process.env.CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';
process.env.VALORANT_API_KEY = process.env.VALORANT_API_KEY || 'test-api-key';
