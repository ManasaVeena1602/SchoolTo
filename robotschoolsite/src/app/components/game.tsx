'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Robot from './Robot';
import useWebSocket from '../hooks/useWebSocket';

export default function Game() {
  const [inputCommand, setInputCommand] = useState('');
  const {
    isConnected,
    lastMessage,
    clientCount,
    messageHistory,
    lastCommand,
    sendCommand
  } = useWebSocket();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputCommand.trim()) {
      sendCommand(inputCommand.trim());
      setInputCommand('');
    }
  };

  const handleQuickCommand = (command: string) => {
    sendCommand(command);
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-8 bg-gray-100 text-gray-800 font-sans">
      {/* Header */}
      <div className="w-full max-w-4xl flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-blue-700">Robot Trainer</h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center">
            <div className={`w-3 h-3 rounded-full mr-2 ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
            <span className="text-sm">{isConnected ? 'Connected' : 'Disconnected'}</span>
          </div>
          <div className="bg-white border border-gray-200 px-4 py-2 rounded-full shadow-sm">
            <span className="text-gray-600">👥 {clientCount} users</span>
          </div>
        </div>
      </div>

      {/* Robot Display */}
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-md p-8 mb-8 relative overflow-hidden">
        <Robot command={lastCommand} />

        <AnimatePresence>
          {lastMessage && lastMessage.feedback && (
            <motion.div
              className="absolute top-6 right-6 bg-blue-50 border border-blue-200 text-blue-800 p-3 rounded-lg shadow-sm max-w-xs"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <p>{lastMessage.feedback}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Command History */}
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-md p-4 mb-8 h-40 overflow-y-auto">
        <h2 className="text-lg font-semibold text-blue-700 mb-2">Command History</h2>
        <div className="space-y-1 text-sm">
          {messageHistory.length === 0 ? (
            <p className="text-gray-400 italic">No commands yet. Try one below!</p>
          ) : (
            messageHistory.map((msg, index) => (
              <div key={index} className="flex items-start gap-2">
                <span className="text-gray-400">{new Date(msg.timestamp || '').toLocaleTimeString()}</span>
                <span className="font-mono text-blue-600">{msg.command}</span>
                <span className="text-gray-700">{msg.feedback}</span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Quick Commands */}
      <div className="w-full max-w-4xl flex flex-wrap gap-2 mb-6 justify-center">
        {['moveForward', 'turnLeft', 'turnRight', 'dance'].map((cmd) => (
          <button
            key={cmd}
            onClick={() => handleQuickCommand(cmd)}
            className="bg-blue-100 hover:bg-blue-200 text-blue-700 px-4 py-2 rounded-md transition-colors border border-blue-300"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="w-full max-w-4xl flex gap-2">
        <input
          type="text"
          value={inputCommand}
          onChange={(e) => setInputCommand(e.target.value)}
          placeholder="Type a command (moveForward, turnLeft, turnRight, dance)"
          className="flex-1 bg-white border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors shadow-sm"
        >
          Send
        </button>
      </form>
    </main>
  );
}
