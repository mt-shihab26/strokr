# strokr

A keyboard-first typing test. Live per-character feedback, charts after every test, full history, targeted practice drills and themes — no ads.

Built with [Laravel for Rust](https://crates.io/crates/laravel-rust) on the backend and Inertia + React + TypeScript + Tailwind on the frontend.

## Requirements

- [Rust](https://www.rust-lang.org/tools/install) 1.100
- [Bun](https://bun.sh) 1.4
- [Node](https://nodejs.org) 26
- [Laravel CLI](https://github.com/laravel/cli-releases)

If you use [mise](https://mise.jdx.dev), run `mise install` to get the right Rust, Bun and Node versions.

Install the Laravel CLI with:

```sh
curl -fsSL https://laravel.com/install.sh | sh
```

## Getting started

```sh
git clone https://github.com/mt-shihab26/strokr.git
cd strokr

cp .env.example .env
cargo run -- key:generate
cargo run -- migrate

bun install
laravel dev
```

`laravel dev` (or `bun run dev`) starts the server, the queue worker and Vite together. The app runs at <http://localhost:8000>.

## License

[MIT](LICENSE)
