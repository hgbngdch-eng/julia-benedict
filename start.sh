#!/bin/sh

echo "â–¶ Starting Chimera Host Hub Production Server..."

# In this project we don't have migrations, but if we had:
# echo "â–¶ Running migrations..."
# npm run db:migrate

echo "âœ“ Ready to serve."
exec npx tsx server.ts
