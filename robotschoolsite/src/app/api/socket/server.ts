import { WebSocketServer } from 'ws';

// Store connected clients and count
let wss: WebSocketServer | null = null;
let connectedClients = new Set();

// Initialize WebSocket server
export function initWebSocketServer() {
  if (wss) return wss;
  
  console.log('Initializing WebSocket server on port 3001');
  wss = new WebSocketServer({ port: 3001 });
  
  wss.on('connection', (ws) => {
    console.log('Client connected');
    // Add client to connected set
    connectedClients.add(ws);
    
    // Broadcast updated client count to all clients
    broadcastClientCount();
    
    // Handle messages from clients
    ws.on('message', (message) => {
      try {
        const data = JSON.parse(message.toString());
        console.log('Received message:', data);
        
        if (data.command) {
          // Simulate processing delay
          setTimeout(() => {
            let feedback = '';
            
            // Generate feedback based on command
            switch (data.command) {
              case 'moveForward':
                feedback = '✅ Robot moved forward successfully.';
                break;
              case 'turnLeft':
                feedback = '✅ Robot turned left successfully.';
                break;
              case 'turnRight':
                feedback = '✅ Robot turned right successfully.';
                break;
              case 'dance':
                feedback = '🎵 Robot is dancing with style!';
                break;
              default:
                feedback = '❓ Unknown command received.';
            }
            
            // Broadcast response to all clients
            const response = JSON.stringify({ 
              command: data.command,
              feedback,
              timestamp: new Date().toISOString()
            });
            
            broadcastMessage(response);
          }, 500); // 500ms delay to simulate processing
        }
      } catch (error) {
        console.error('Error processing message:', error);
      }
    });
    
    // Handle client disconnection
    ws.on('close', () => {
      console.log('Client disconnected');
      connectedClients.delete(ws);
      broadcastClientCount();
    });
  });
  
  return wss;
}

// Broadcast message to all connected clients
export function broadcastMessage(message: string) {
  if (!wss) return;
  
  connectedClients.forEach((client: any) => {
    if (client.readyState === 1) { // OPEN
      client.send(message);
    }
  });
}

// Broadcast client count to all connected clients
export function broadcastClientCount() {
  const count = connectedClients.size;
  console.log(`Broadcasting client count: ${count}`);
  broadcastMessage(JSON.stringify({ 
    type: 'clientCount', 
    count 
  }));
}

// Initialize the server automatically in development mode
if (typeof window === 'undefined' && process.env.NODE_ENV !== 'production') {
  const server = initWebSocketServer();
  console.log('WebSocket server started automatically in development mode');
}