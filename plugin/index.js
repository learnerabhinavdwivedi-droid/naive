#!/usr/bin/env node

/**
 * Executa Plugin for Anna
 * Communicates exclusively via JSON-RPC 2.0 over standard input and standard output.
 */

const readline = require('readline');

// Tool definitions that Anna runtime can discover (if requested via a specific method)
const TOOLS = [
  {
    name: 'ping',
    description: 'A simple ping-pong tool to verify the plugin is active.',
    parameters: {
      type: 'object',
      properties: {
        message: {
          type: 'string',
          description: 'The message to echo back',
        },
      },
      required: ['message'],
    },
  },
];

// Helper to write JSON-RPC response to stdout
function sendResponse(id, result) {
  process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, result }) + '\n');
}

// Helper to write JSON-RPC error to stdout
function sendError(id, code, message) {
  process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, error: { code, message } }) + '\n');
}

// Initialize the readline interface to listen to stdin
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: false,
});

// Process each incoming line as a JSON-RPC request
rl.on('line', (line) => {
  if (!line.trim()) return;

  try {
    const request = JSON.parse(line);

    // Validate JSON-RPC 2.0 format
    if (request.jsonrpc !== '2.0' || !request.method) {
      return sendError(request.id || null, -32600, 'Invalid Request');
    }

    // Handle tool discovery/listing
    if (request.method === 'list_tools') {
      return sendResponse(request.id, { tools: TOOLS });
    }

    // Handle tool execution
    if (request.method === 'execute_tool') {
      const { name, arguments: args } = request.params || {};

      if (name === 'ping') {
        const message = args.message || 'pong';
        return sendResponse(request.id, { message: `Received: ${message}` });
      }

      return sendError(request.id, -32601, `Method not found: ${name}`);
    }

    // Fallback for unknown methods
    return sendError(request.id, -32601, `Method not found: ${request.method}`);
  } catch (err) {
    // Parse error
    sendError(null, -32700, 'Parse error');
  }
});

rl.on('close', () => {
  process.exit(0);
});
