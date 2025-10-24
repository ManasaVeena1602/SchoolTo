import { useState, useEffect, useCallback, useRef } from 'react';

interface WebSocketMessage {
  command?: string;
  feedback?: string;
  timestamp?: string;
  type?: string;
  count?: number;
}

export default function useWebSocket() {
  const [isConnected, setIsConnected] = useState(false);
  const [lastMessage, setLastMessage] = useState<WebSocketMessage | null>(null);
  const [clientCount, setClientCount] = useState(0);
  const [messageHistory, setMessageHistory] = useState<WebSocketMessage[]>([]);
  const [lastCommand, setLastCommand] = useState<string | null>(null);
  const socketRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize WebSocket connection
  const connectWebSocket = useCallback(function initWebSocket() {
    // Close existing connection if any
    if (socketRef.current) {
      socketRef.current.close();
    }

    // Create WebSocket connection
    const socket = new WebSocket('ws://localhost:3001');
    socketRef.current = socket;

    // Connection opened
    socket.addEventListener('open', () => {
      console.log('WebSocket connected');
      setIsConnected(true);
      
      // Clear any reconnect timeout
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
        reconnectTimeoutRef.current = null;
      }
    });

    // Listen for messages
    socket.addEventListener('message', (event) => {
      try {
        const data = JSON.parse(event.data);
        console.log('Received message:', data);
        
        if (data.type === 'clientCount') {
          setClientCount(data.count);
        } else if (data.command) {
          setLastMessage(data);
          setLastCommand(data.command);
          setMessageHistory(prev => [...prev.slice(-9), data]);
        }
      } catch (error) {
        console.error('Error parsing message:', error);
      }
    });

    // Connection closed
    socket.addEventListener('close', () => {
      console.log('WebSocket disconnected');
      setIsConnected(false);
      
      // Attempt to reconnect after 2 seconds
      reconnectTimeoutRef.current = setTimeout(() => {
        console.log('Attempting to reconnect...');
        initWebSocket(); // Call the named function instead
      }, 2000);
    });

    // Handle errors
    socket.addEventListener('error', (error) => {
      console.error('WebSocket error:', error);
    });
  }, []);

  // Initialize connection on component mount
  useEffect(() => {
    let isMounted = true;
    
    // Fetch the API route first to ensure the WebSocket server is running
    fetch('/api/socket')
      .then(response => {
        if (isMounted) {
          console.log('API route response:', response.status);
          connectWebSocket();
        }
      })
      .catch(error => {
        if (isMounted) {
          console.error('Error fetching API route:', error);
          connectWebSocket(); // Try to connect anyway
        }
      });

    // Clean up on unmount
    return () => {
      isMounted = false;
      
      if (socketRef.current) {
        socketRef.current.close();
      }
      
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
    };
  }, [connectWebSocket]);

  // Send command to WebSocket server
  const sendCommand = useCallback((command: string) => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      console.log('Sending command:', command);
      socketRef.current.send(JSON.stringify({ command }));
    } else {
      console.warn('WebSocket not connected, cannot send command');
      // Try to reconnect
      connectWebSocket();
    }
  }, [connectWebSocket]);

  return {
    isConnected,
    lastMessage,
    clientCount,
    messageHistory,
    lastCommand,
    sendCommand
  };
}