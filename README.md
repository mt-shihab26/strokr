# strokr

A keyboard-first typing speed trainer. It gives per-character feedback as you type, charts WPM and accuracy after each test, and keeps a history of past tests.

Built with [Laravel Rust](https://laravel.com/rust) on the backend and Inertia + React + TypeScript + Tailwind on the frontend.

## Requirements

- [Rust](https://www.rust-lang.org/tools/install) 1.100
- [Bun](https://bun.sh) 1.4
- [Node](https://nodejs.org) 26
- [Laravel CLI](https://github.com/laravel/cli-releases)

If you use [mise](https://mise.jdx.dev), run `mise install` to get the right Rust, Bun and Node versions.

Install the Laravel CLI with `curl -fsSL https://laravel.com/install.sh | sh`

## Getting started

```sh
git clone https://github.com/mt-shihab26/strokr.git
cd strokr

cp .env.example .env
cargo run -- key:generate
cargo run -- migrate

bun install
```

`laravel dev` (or `bun run dev`) starts the server, the queue worker and Vite together.

The app runs at <http://localhost:8000>.

## License

[MIT](LICENSE)
