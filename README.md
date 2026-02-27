# forage

A sleek terminal UI for exploring, searching, and managing npm packages. Think [crates-tui](https://github.com/ratatui/crates-tui) but for npm.

<img width="1312" height="328" alt="Screenshot 2026-02-27 at 2 20 13 PM" src="https://github.com/user-attachments/assets/413234d1-bdcb-4146-9f8d-246dda722614" />

## Features

- **Discovery Dashboard** — Popular packages, curated categories, and local project summary at a glance
- **Search** — Fast, debounced search across the npm registry with download stats and version info
- **Package Details** — README rendering, version history, dependency tree, download sparklines
- **Local Awareness** — Detects your `package.json`, shows installed versions, highlights outdated deps
- **Actions** — Copy install commands to clipboard, open npm/repo/docs in browser
- **Keyboard-Driven** — Vim-style navigation throughout

## Install

```sh
npm install -g forage-cli
```

Requires **Node.js 20+**.

## Usage

```sh
# Open the discovery dashboard
forage

# Jump straight to search results
forage react
```

## Keybindings

### Dashboard

| Key | Action |
|-----|--------|
| `Tab` | Cycle sections (Popular / Categories / Local) |
| `j` `k` `↑` `↓` | Navigate within section |
| `Enter` | Select package / category / open local view |
| `/` | Jump to search |
| `q` | Quit |

### Search

| Key | Action |
|-----|--------|
| `/` | Focus search input |
| `Esc` | Unfocus input / return to dashboard |
| `j` `k` `↑` `↓` | Navigate results |
| `Enter` | View package details |
| `y` | Copy install command |
| `o` | Open on npm |
| `l` | View local dependencies |
| `g` `G` | Jump to top / bottom |
| `q` | Quit |

### Package Detail

| Key | Action |
|-----|--------|
| `Esc` | Go back |
| `Tab` | Cycle tabs (Overview / Versions / Dependencies) |
| `j` `k` `↑` `↓` | Scroll content |
| `y` | Copy install command |
| `o` | Open on npm |
| `r` | Open repository |
| `d` | Open docs / homepage |
| `g` `G` | Jump to top / bottom |
| `q` | Quit |

### Local Dependencies

| Key | Action |
|-----|--------|
| `Esc` | Go back |
| `j` `k` `↑` `↓` | Navigate dependencies |
| `Enter` | View package details |
| `y` | Copy install command |
| `g` `G` | Jump to top / bottom |
| `q` | Quit |

## How It Works

Forage uses the public [npm registry API](https://github.com/npm/registry/blob/main/docs/REGISTRY-API.md) and [npm downloads API](https://github.com/npm/registry/blob/main/docs/download-counts.md). No authentication required. All data is fetched in real-time with no local caching between sessions.

Local project detection reads `package.json` from your current working directory and detects your package manager via lock files (`pnpm-lock.yaml`, `yarn.lock`, or falls back to npm).


## Built With

- [Ink](https://github.com/vadimdemedes/ink) — React for CLIs
- [Zustand](https://github.com/pmndrs/zustand) — State management
- [marked](https://github.com/markedjs/marked) + [marked-terminal](https://github.com/mikaelbr/marked-terminal) — README rendering

## License

MIT
