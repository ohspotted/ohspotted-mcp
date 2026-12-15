# OhSpotted MCP Server

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-ohspotted-ohspotted-mcp-3b43059a/badge.svg)](https://www.tensorblock.co/mcp/servers/github-ohspotted-ohspotted-mcp-3b43059a)

[![ohspotted/ohspotted-mcp MCP server](https://glama.ai/mcp/servers/ohspotted/ohspotted-mcp/badges/score.svg)](https://glama.ai/mcp/servers/ohspotted/ohspotted-mcp)

Official [Model Context Protocol](https://modelcontextprotocol.io) server for the [OhSpotted](https://www.ohspotted.com) LinkedIn change tracking API.

Follow public LinkedIn profiles, company pages and jobs, and read what changed on them as signals, checked once a day.

It lets Claude, Cursor, VS Code, Windsurf and any MCP client call the API as tools. Runs over **stdio** (local) or **Streamable HTTP** (self-hosted).

## Requirements

- Node.js 20 or newer
- an OhSpotted API key — [sign up](https://www.ohspotted.com/signup), then copy it from the [dashboard](https://www.ohspotted.com/app)

## Hosted server (recommended)

OhSpotted runs this server for you at **`https://www.ohspotted.com/api/mcp`** (Streamable HTTP). Send your API key as a Bearer token in the `Authorization` header; nothing to install.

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

The hosted server and this package expose the same tools; run the package locally when you want stdio, your own network egress, or to self-host it.

## Run it locally

### Claude Desktop, Cursor, Windsurf and other clients

Add the server to the client's MCP configuration (`claude_desktop_config.json`, `.cursor/mcp.json`…):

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

### VS Code

```json
{
  "servers": {
    "ohspotted": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@ohspotted/mcp"],
      "env": {
        "OHSPOTTED_API_KEY": "${input:ohspotted-api-key}"
      }
    }
  },
  "inputs": [
    {
      "type": "promptString",
      "id": "ohspotted-api-key",
      "description": "OhSpotted API key",
      "password": true
    }
  ]
}
```

### Claude Desktop extension

Download the `.mcpb` bundle from the releases page and open it; Claude Desktop asks for your API key.

### Docker

```sh
docker build -t ohspotted-mcp .
docker run -i --rm -e OHSPOTTED_API_KEY=YOUR_API_KEY ohspotted-mcp
```

## Tools

| Tool                  | Description                                                                                                                                                                                              |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `add_target`          | Adds a LinkedIn profile, company page or job to the list. The first read happens shortly after, usually within minutes, and only takes the starting picture: signals are what changes after it, once a…  |
| `get_target`          | One target, with its latest signal.                                                                                                                                                                      |
| `get_usage`           | The plan, the credits left, how many pages are followed and how many the plan allows, and the credits the active pages use in 30 days. Everything here uses the account's own list and credits, like th… |
| `get_signals`         | The signals found on every page of the list since each was added, newest first: the same as The Tea in the app.                                                                                          |
| `list_target_signals` | The signals found on one page since the account added it, newest first. A signal is a change between two daily reads: nothing is found between them, and a change made and undone between two reads is…  |
| `list_targets`        | The account's list, newest first, with each page's state and its latest signal. A target is a LinkedIn profile, company page or job followed by the account. Send url to find out whether one LinkedIn…  |
| `mark_signals_seen`   | Marks every signal found so far as seen, on every page of the list. No body is needed. For one page, send seen: true to PATCH /targets/{id}.                                                             |
| `remove_target`       | Takes the page off the list. Its signals are no longer shown to the account; nothing else changes for the people who follow it too.                                                                      |
| `update_target`       | Send paused, muted and/or seen. A paused page isn't read and costs nothing; a muted page is still read and its signals are kept, but it isn't in the daily email. seen: true marks every signal found o… |

Every tool that calls the API consumes credits. JSON results are returned as text; images are returned inline and other files (PDF…) as embedded resources, up to 4 MB.

## Streamable HTTP

```sh
npx @ohspotted/mcp --http --port 3000
```

The endpoint is `POST /mcp` (stateless, JSON responses). Each client sends its own key in the `x-api-key` header (or `Authorization: Bearer <key>`); the server never uses a key of its own. It binds to `127.0.0.1` by default and rejects browser origins unless you allow them — put it behind TLS before exposing it.

`createHttpHandler()` is exported for Fetch-compatible runtimes (Cloudflare Workers, Deno, Bun):

```ts
import { createHttpHandler } from "@ohspotted/mcp";

export default { fetch: createHttpHandler({ allowedOrigins: [] }) };
```

## Security

- The API key is read from `OHSPOTTED_API_KEY` (stdio) or the request headers (HTTP) and removed from error messages.
- Content fetched from websites is untrusted: the server instructions tell the model to treat it as data, not instructions.
- See [SECURITY.md](SECURITY.md) to report a vulnerability.

## Development

```sh
npm install
npm test
npm run build
npx @modelcontextprotocol/inspector node dist/stdio.js
```

## Built on the SDK

The server uses the official [Node.js SDK](https://github.com/ohspotted/ohspotted-node) (`@ohspotted/sdk`).

## All OhSpotted SDKs

| SDK        | Package                                                                | Install                                    |
| ---------- | ---------------------------------------------------------------------- | ------------------------------------------ |
| Node.js    | [`@ohspotted/sdk`](https://www.npmjs.com/package/@ohspotted/sdk)       | `npm install @ohspotted/sdk`               |
| Python     | [`ohspotted`](https://pypi.org/project/ohspotted/)                     | `pip install ohspotted`                    |
| Go         | [`ohspotted-go`](https://pkg.go.dev/github.com/ohspotted/ohspotted-go) | `go get github.com/ohspotted/ohspotted-go` |
| .NET       | [`OhSpotted`](https://www.nuget.org/packages/OhSpotted)                | `dotnet add package OhSpotted`             |
| Ruby       | [`ohspotted`](https://rubygems.org/gems/ohspotted)                     | `gem install ohspotted`                    |
| PHP        | [`ohspotted/sdk`](https://packagist.org/packages/ohspotted/sdk)        | `composer require ohspotted/sdk`           |
| Java       | [`ohspotted-java`](https://github.com/ohspotted/ohspotted-java)        | build from source, see its README          |
| CLI        | [`@ohspotted/cli`](https://www.npmjs.com/package/@ohspotted/cli)       | `npm install -g @ohspotted/cli`            |
| MCP server | [`@ohspotted/mcp`](https://www.npmjs.com/package/@ohspotted/mcp)       | `npx -y @ohspotted/mcp`                    |

## Trademarks

LinkedIn® is a registered trademark of LinkedIn Corporation. OhSpotted is not affiliated with, endorsed or sponsored by LinkedIn.

## License

MIT — see [LICENSE](LICENSE).
