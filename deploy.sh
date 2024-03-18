#!/bin/bash

npm ci &&
npm run build &&
npx prisma migrate deploy &&
NODE_ENV=production node .output/server/index.mjs
