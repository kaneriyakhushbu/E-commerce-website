@echo off
echo Starting Fashion Store Application...
echo.

echo Checking MongoDB connection...
node test-order-creation.js

echo.
echo Starting Next.js development server...
npm run dev