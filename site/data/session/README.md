# Session figures

`usage.json` holds the agent session's figures, copied from the Claude Code session API's `get_session` response (the `claude-code-remote` tool that describes the agent's own session). Only numbers and timestamps are kept; nothing personal or account-identifying.

| Field | From the response | What it is |
| --- | --- | --- |
| `fetchedAt` | `updated_at` | When the response was taken |
| `sessionCreatedAt` | `created_at` | When the session started |
| `elapsedMinutes` | the two above | Wall-clock minutes between them |
| `usageReported` | `external_metadata.usage` | Whether the response carried token counts |

For this session the response carried no token counts, so the front page shows none, rather than an estimate. It doesn't show the elapsed time either: the session was continued from earlier work, so the time since `created_at` undercounts it. When a later response does carry them, add `inputTokens`, `outputTokens`, `cacheReadTokens` and `cacheWriteTokens` from `external_metadata.usage`, and set `usageReported` to `true`.

The agent refreshes the file as the last content commit of each pull request.
