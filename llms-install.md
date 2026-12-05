# Installing the OhSpotted MCP server

Instructions for AI agents installing this server for a user.

1. Check that Node.js 20 or newer is available (`node --version`).
2. Ask the user for their OhSpotted API key. They can create one at https://www.ohspotted.com/signup and copy it from https://www.ohspotted.com/app.
   Never print the key back or commit it to a file in a repository.
3. Prefer the hosted server: add it with URL `https://www.ohspotted.com/api/mcp` and the header `Authorization: Bearer <key>`:

```json
{
  "mcpServers": {
    "ohspotted": {
      "url": "https://www.ohspotted.com/api/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_API_KEY"
      }
    }
  }
}
```

Or run it locally over stdio:

```json
{
  "mcpServers": {
    "ohspotted": {
      "command": "npx",
      "args": ["-y", "@ohspotted/mcp"],
      "env": {
        "OHSPOTTED_API_KEY": "YOUR_API_KEY"
      }
    }
  }
}
```

4. Restart the client and check that the `add_target` tool is listed.

The server needs no other configuration. Each tool call that reaches the API consumes OhSpotted credits.
