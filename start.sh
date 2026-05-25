#!/bin/bash
# onegit - minimal git client (cgit-style)
set -e

cd "$(cd "$(dirname "$0")" && pwd)"

# Build plugin if needed
if [ ! -f "server/git_plugin.so" ]; then
    echo "Building C++ plugin..."
    cd core
    meson setup build --buildtype=release 2>/dev/null || meson setup build --buildtype=release --wipe
    meson compile -C build
    cp build/git_plugin.so ../server/git_plugin.so
    cd ..
fi

# Ensure repo directory exists
mkdir -p repo

echo "Starting onegit server..."
echo "  URL:     http://localhost:3000/app"
echo "  Repos:   $(pwd)/repo/"
echo ""

# Start hs-http from project root
exec hs-http
