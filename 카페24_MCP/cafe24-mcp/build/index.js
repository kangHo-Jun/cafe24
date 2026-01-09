import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema, } from "@modelcontextprotocol/sdk/types.js";
import axios from "axios";
import dotenv from "dotenv";
import { TokenManager } from "./token-manager.js";
dotenv.config();
const MALL_ID = process.env.MALL_ID;
const CLIENT_ID = process.env.CLIENT_ID;
const CLIENT_SECRET = process.env.CLIENT_SECRET;
let ACCESS_TOKEN = process.env.CAFE24_ACCESS_TOKEN;
const REFRESH_TOKEN = process.env.CAFE24_REFRESH_TOKEN;
const API_VERSION = "2025-12-01";
if (!MALL_ID || !ACCESS_TOKEN || !CLIENT_ID || !CLIENT_SECRET || !REFRESH_TOKEN) {
    console.error("Missing required environment variables");
    process.exit(1);
}
// Initialize TokenManager
const tokenManager = new TokenManager(MALL_ID, CLIENT_ID, CLIENT_SECRET, ACCESS_TOKEN, REFRESH_TOKEN);
const cafe24Api = axios.create({
    baseURL: `https://${MALL_ID}.cafe24api.com/api/v2/admin/`,
    headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
        "Content-Type": "application/json",
        "X-Cafe24-Api-Version": API_VERSION,
    },
});
// Add response interceptor to handle token expiration
cafe24Api.interceptors.response.use((response) => response, async (error) => {
    const originalRequest = error.config;
    // If 401 error and we haven't retried yet
    if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;
        try {
            console.error("🔄 Access token expired, refreshing...");
            const newAccessToken = await tokenManager.refreshAccessToken();
            // Update the authorization header
            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
            cafe24Api.defaults.headers.Authorization = `Bearer ${newAccessToken}`;
            // Retry the original request
            return cafe24Api(originalRequest);
        }
        catch (refreshError) {
            console.error("❌ Failed to refresh token:", refreshError);
            return Promise.reject(refreshError);
        }
    }
    return Promise.reject(error);
});
const server = new Server({
    name: "cafe24-mcp",
    version: "1.0.0",
}, {
    capabilities: {
        tools: {},
    },
});
/**
 * List available tools
 */
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [
            {
                name: "health_check",
                description: "Check server health and environment variables (safe)",
                inputSchema: {
                    type: "object",
                    properties: {},
                },
            },
            {
                name: "get_shop_info",
                description: "Get general information about the Cafe24 shop",
                inputSchema: {
                    type: "object",
                    properties: {},
                },
            },
            {
                name: "get_products",
                description: "List products from the shop",
                inputSchema: {
                    type: "object",
                    properties: {
                        limit: { type: "number", description: "Number of products to return (max 100)" },
                        offset: { type: "number", description: "Offset for pagination" },
                    },
                },
            },
            {
                name: "get_orders",
                description: "List recent orders from the shop",
                inputSchema: {
                    type: "object",
                    properties: {
                        start_date: { type: "string", description: "Start date (YYYY-MM-DD)" },
                        end_date: { type: "string", description: "End date (YYYY-MM-DD)" },
                        limit: { type: "number", description: "Number of orders to return" },
                    },
                },
            },
        ],
    };
});
/**
 * Handle tool calls
 */
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    console.error(`Executing tool: ${name} with args:`, args);
    try {
        switch (name) {
            case "health_check": {
                return {
                    content: [
                        {
                            type: "text",
                            text: JSON.stringify({
                                mall_id: MALL_ID,
                                api_version: API_VERSION,
                                has_token: !!ACCESS_TOKEN,
                                token_preview: ACCESS_TOKEN ? `${ACCESS_TOKEN.substring(0, 4)}...` : "none",
                                base_url: cafe24Api.defaults.baseURL,
                            }, null, 2),
                        },
                    ],
                };
            }
            case "get_shop_info": {
                const url = `https://${MALL_ID}.cafe24.com/api/v2/admin/shop`;
                console.error(`Calling API: ${url}`);
                const response = await cafe24Api.get(url);
                return {
                    content: [{ type: "text", text: JSON.stringify(response.data, null, 2) }],
                };
            }
            case "get_products": {
                const { limit = 10, offset = 0 } = args || {};
                const url = "products";
                console.error(`Calling API: ${cafe24Api.defaults.baseURL}${url}`);
                const response = await cafe24Api.get(url, {
                    params: { limit, offset },
                });
                return {
                    content: [{ type: "text", text: JSON.stringify(response.data, null, 2) }],
                };
            }
            case "get_orders": {
                const { start_date, end_date, limit = 10 } = args || {};
                const url = "orders";
                console.error(`Calling API: ${cafe24Api.defaults.baseURL}${url}`);
                const response = await cafe24Api.get(url, {
                    params: { start_date, end_date, limit },
                });
                return {
                    content: [{ type: "text", text: JSON.stringify(response.data, null, 2) }],
                };
            }
            default:
                throw new Error(`Unknown tool: ${name}`);
        }
    }
    catch (error) {
        console.error(`Error in tool ${name}:`, error.response?.data || error.message);
        return {
            content: [
                {
                    type: "text",
                    text: `Error calling Cafe24 API: ${JSON.stringify(error.response?.data?.error || error.message, null, 2)}`,
                },
            ],
            isError: true,
        };
    }
});
/**
 * Start the server
 */
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("Cafe24 MCP Server running on stdio");
}
main().catch((error) => {
    console.error("Fatal error in main():", error);
    process.exit(1);
});
