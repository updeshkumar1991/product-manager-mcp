// src/index.js
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
// Base URL of the running Product Management API
const API_BASE = process.env.PRODUCT_API_URL ?? 'http://localhost:3000';
// Helper: make a request to the Product API
async function apiRequest(method, path, body) {
const options = {
method,
headers: { 'Content-Type': 'application/json' },
};
if (body) options.body = JSON.stringify(body);
const res = await fetch(`${API_BASE}${path}`, options);
return res.json();
}
// Initialise the MCP server
const server = new McpServer({
name: 'product-mcp-server',
version: '1.0.0',
});
// ── Tools, Resources, Prompts registered below ──
s
// Start the server on stdio
async function main() {
const transport = new StdioServerTransport();
await server.connect(transport);console.error('product-mcp-server running on stdio');
}
main().catch(err => {
console.error('Fatal error:', err);
process.exit(1);
});
