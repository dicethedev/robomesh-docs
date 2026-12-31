# RoboMesh Docs

The documentation for [RoboMesh](https://github.com/Daveboycyber/robomesh), built with [Vocs](https://vocs.dev).

```bash
npm install
npm run dev
```

It opens at http://localhost:5173. You need Node 22.18 or newer.

| Command | Does |
| --- | --- |
| `npm run dev` | Shows the docs, reloading as you write |
| `npm run build` | Builds the site into `dist/`. Fails on a dead link |
| `npm run preview` | Serves the built site |

## Write a page

1. Add an `.mdx` file under `src/pages`. `src/pages/connect/ros2.mdx` becomes `/connect/ros2`.
2. Add it to `sidebar` in `vocs.config.ts`.

3. For numbered steps or a screenshot, use `Flow` and `Shot` from `src/components/Flow.tsx`.
4. If people will notice the change, add a line to `src/pages/whats-new.mdx`.

Colours and fonts are in `src/pages/_root.css`.

## Keep it true

The facts here come from the RoboMesh code. When these change there, change them here:

| In RoboMesh | Here |
| --- | --- |
| `server/mesh/mesh.controller.ts`, `mesh.schemas.ts` | `reference/api.mdx`, `reference/errors.mdx` |
| `server/mcp/mcp.controller.ts` | `reference/mcp.mdx` |
| `server/mesh/reputation.ts` | `concepts/records.mdx` |
| `connectors/` | `connect/` |
| `server/protocol/` | `concepts/automatic-picking.mdx`, `use/automatic.mdx` |
| `comms/`, `server/rooms/` | `concepts/rooms.mdx`, `connect/python.mdx`, `use/private-room.mdx` |
| `worker/`, `comms/relay/` | `self-hosting/relay-and-worker.mdx` |
| `src/components/` | `use/`, and the screenshots in `public/shots` |
| `src/data/openMachines.ts` | `credits.mdx` |
| `.env.example` | `self-hosting/index.mdx` |
