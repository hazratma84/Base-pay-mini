# Base Pay Mini

A Next.js mini-app for on-chain payments on Base (ETH + ERC-20). Includes QR-pay, backend logging, and invoice generation.

## Quick start

1. Copy the repo.
2. `npm install`
3. `cp .env.example .env.local` and fill values.
4. `npm run dev` to start.

## Features
- Connect wallet (MetaMask / Coinbase)
- Send ETH or ERC-20 token payments
- Generate QR-pay links for easy pay-by-scan
- Backend logging and invoice generation

Security note: This is a starter project. Production needs stronger validation, authentication for API routes, and rate-limiting.
