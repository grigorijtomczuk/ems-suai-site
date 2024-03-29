#!/bin/bash

npm ci &&
npm run build &&
npx prisma migrate deploy &&

# Start daemon with pm2 (npm install pm2 -g)
NODE_ENV=production pm2 start .output/server/index.mjs --name emssite
