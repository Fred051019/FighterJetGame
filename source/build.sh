#!/bin/sh
# bundles src/ into site/game.js; needs `npm i esbuild` in tools/
cd "$(dirname "$0")" && tools/node_modules/.bin/esbuild src/main.js --bundle --minify --format=iife --target=es2022 --alias:three=./vendor/three.module.js --outfile=site/game.js
