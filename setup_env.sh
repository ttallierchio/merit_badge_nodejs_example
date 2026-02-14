#!/usr/bin/env bash
set -euo pipefail

echo "Checking for Node.js..."
if command -v node >/dev/null 2>&1; then
  echo "Found Node: $(node -v)"
else
  echo "Node.js not found. Attempting to install Node.js 18 (requires sudo)..."
  if ! command -v curl >/dev/null 2>&1; then
    echo "curl is required to install Node.js. Install curl and re-run this script." >&2
    exit 1
  fi
  curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
  sudo apt-get install -y nodejs
fi

echo "Installing project dependencies..."
npm install

echo "Setup complete. Run './run.sh' or 'npm start' to run the app."
