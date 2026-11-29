# Fathan System Monitor

A desktop application for monitoring hardware status. This project is built with Tauri, React, and Recharts as a system monitor interface prototype.

## Feature

- Navigation between Overview, CPU, Memory, GPU, Storage, Network, Processes, and Settings pages
- Hardware summary cards
- Periodic CPU usage chart using Recharts
- Light and dark themes
- React frontend integration with Rust backend commands

> Some interface data is currently static or example data. Direct hardware monitoring through the operating system has not yet been fully implemented.

## Technology

- [Tauri 2](https://tauri.app/) for the desktop application
- [React 19](https://react.dev/) for the user interface
- [Vite](https://vite.dev/) for frontend development
- [Recharts](https://recharts.org/) for charts
- [Rust](https://www.rust-lang.org/) for the application backend

## Requirement

Make sure your system has:

- Node.js and npm
- Rust and Cargo
- The Tauri platform dependencies for your operating system

See the [Tauri prerequisite guide](https://tauri.app/start/prerequisites/) if Tauri cannot run on your system.

## Installation

1. Clone this repository:

   ```bash
   git clone https://github.com/FathanReal-commits/fathan-system-monitor1.git
   cd fathan-system-monitor1
   ```

2. Install frontend dependencies:

   ```bash
   npm install
   ```

## Running Application

Run the application in development mode:

```bash
npm run tauri dev
```

This command starts the Vite frontend and opens the Tauri application window.

## Available Scripts

| Command | Function |
| --- | --- |
| `npm run dev` | Starts the Vite frontend |
| `npm run build` | Creates a production frontend build |
| `npm run preview` | Previews the frontend build locally |
| `npm run tauri dev` | Runs the Tauri application in development mode |
| `npm run tauri build` | Builds the desktop application package |

## Project Structure

```text
.
├── src/                 # React frontend code
├── src-tauri/           # Rust backend and Tauri configuration
│   ├── src/
│   └── tauri.conf.json
├── public/              # Public assets
├── package.json
└── vite.config.js
```

## Development

The main interface components are in `src/App.jsx`, while the application styles are in `src/App.css`. Rust commands can be added to `src-tauri/src/lib.rs` and invoked from React using `invoke` from `@tauri-apps/api/core`.

## Roadmap

- Retrieve CPU, RAM, GPU, storage, and network data directly from the system
- Add RAM and other hardware usage charts
- Connect the process list to active system processes
- Improve interface responsiveness and consistency
