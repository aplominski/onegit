# onegit

Minimal, self-contained git web client (cgit-style) served by **hs-http** — a single C++ plugin with no runtime dependencies beyond `git` and the server binary.

## Features

- **Repo list** — scans `./repo/` for git repositories, shows current branch and last commit
- **File browser** — tree view with directory navigation and file content display
- **README rendering** — auto-detects and renders README.md (with markdown support: headings, lists, code blocks, bold/italic, inline code)
- **Commit history** — paginated full log with 20 commits per page, author, date
- **Branch selector** — dropdown to switch branches, with remote URL display
- **Repo stats** — commit count, branch count, contributor count, file count, last commit time
- **JSON API** — `/api?action=repos`, `/api?action=log&repo=<name>`
- **Dark theme** — GitHub-dark-inspired CSS, no JavaScript framework
- **No build-time JS** — zero frontend tooling, all assets embedded in the plugin binary

## Requirements

- Linux (uses `dirent.h`, `unistd.h`, `sys/wait.h`)
- C++17 compiler (gcc or clang)
- [hs-http](https://github.com/...) — the HTTP server (headers in `/usr/local/include`)
- `xxd` (part of vim-common) — for embedding static assets
- `meson` + `ninja` — build system
- `git` — obviously

## Build & Run

```sh
# Clone repos into ./repo/ (symlinks work too)
git clone --bare git@github.com:user/project.git repo/project

# Build and start
./start.sh
  # → http://localhost:3000/
```

Or manually:

```sh
cd core
meson setup build --buildtype=release
meson compile -C build
cp build/git_plugin.so ../server/
mkdir -p ../repo
cd ..
hs-http
```

## Project structure

```
.
├── core/                  # C++ plugin source
│   ├── git_plugin.cpp     # ~900 lines, single-file plugin
│   ├── meson.build        # Meson build with xxd asset embedding
│   └── scripts/
│       ├── style.css      # Dark theme stylesheet
│       └── enhance.js     # Client-side: click-to-copy hash, toast notifications
├── server/
│   ├── config             # hs-http config
│   └── git_plugin.so      # Built plugin (compiled)
├── repo/                  # Your git repositories (bare or regular clones)
├── start.sh               # Build & launch script
└── config                 # hs-http server configuration (port 3000)
```

## Configuration

Edit `config` or `server/config`:

```
listen=3000
interface=0.0.0.0
plugin server/git_plugin.so /
```

The plugin is mounted at `/` — all routes are handled by the C++ plugin.

## API

| Endpoint                          | Description                |
|-----------------------------------|----------------------------|
| `GET /`                           | Repo list (HTML)           |
| `GET /?repo=<name>`               | Repo detail (HTML)         |
| `GET /?page=log&repo=<name>`      | Commit history (HTML)      |
| `GET /style.css`                  | Stylesheet                 |
| `GET /enhance.js`                 | Client-side enhancements   |
| `GET /api?action=repos`           | JSON: list of repos        |
| `GET /api?action=log&repo=<name>` | JSON: recent 30 commits    |
