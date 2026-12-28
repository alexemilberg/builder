# builder

A visual tool for building agents.

- `backend/`: Rust HTTP API (axum)
- `frontend/`: React + TypeScript (Vite, Biome)

## Development

Requires stable Rust and Node 26 (`fnm use` picks up `.node-version`).

Run each in its own terminal, from the repository root:

```sh
cargo run
```

```sh
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. Vite proxies `/api` to the backend on port 3001.

| Variable          | Used by  | Default                 |
| ----------------- | -------- | ----------------------- |
| `BUILDER_ADDR`    | backend  | `127.0.0.1:3001`        |
| `BUILDER_API_URL` | frontend | `http://127.0.0.1:3001` |
| `RUST_LOG`        | backend  | debug for this app      |

## Checks

```sh
cargo fmt --check
cargo clippy --all-targets -- -D warnings
cargo test
```

```sh
cd frontend
npm run check   # Biome lint + format; `npm run fix` applies fixes
npm run build   # typecheck + production build
```
