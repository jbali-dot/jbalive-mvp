#!/usr/bin/env bash
set -e
echo "Setting up example env files..."
cp -n client/.env.example client/.env || true
cp -n server/.env.example server/.env || true
echo "Done."
