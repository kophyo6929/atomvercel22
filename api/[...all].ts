import type { VercelRequest, VercelResponse } from '@vercel/node';
import app from '../backend/src/index';

export default function handler(req: VercelRequest, res: VercelResponse) {
  // Set up serverless environment
  if (!process.env.NODE_ENV) {
    process.env.NODE_ENV = 'production';
  }

  // Handle the request with Express app
  return new Promise((resolve, reject) => {
    app(req, res);
    res.on('finish', resolve);
    res.on('error', reject);
  });
}