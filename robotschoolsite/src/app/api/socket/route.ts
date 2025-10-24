import { NextRequest } from 'next/server';
import { initWebSocketServer } from './server';

// Initialize the WebSocket server
initWebSocketServer();

// Handle the HTTP request
export async function GET(req: NextRequest) {
  return new Response('WebSocket server is running on port 3001', {
    status: 200,
    headers: {
      'Content-Type': 'text/plain',
    },
  });
}