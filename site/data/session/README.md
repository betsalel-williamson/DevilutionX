# Session figures

`usage.json` holds the agent session's figures, copied from the Claude Code session API's `get_session` response (the `claude-code-remote` tool that describes the agent's own session). Only numbers and timestamps are kept; nothing personal or account-identifying.

| Field | From the response | What it is |
| --- | --- | --- |
| `fetchedAt` | `updated_at` | When the response was taken |
| `sessionCreatedAt` | `created_at` | When the session started |
| `inputTokens`, `outputTokens`, `cacheReadTokens`, `cacheWriteTokens` | `external_metadata.usage` | The session's token counts |
| `costUsd` | `external_metadata.usage.cost_usd` | The session's cost in US dollars, rounded to cents |
| `usageReported` | `external_metadata.usage` | Whether the response carried token counts |

The first response, taken mid-session, carried no `usage` block, so the counts were added from a later one. The counts cover this session only; earlier sessions that worked on the same edition aren't included.

The agent refreshes the file as the last content commit of each pull request.
