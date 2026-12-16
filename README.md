# Hello Hedera (HSCS / EVM) Smart Contract Starter

Minimal "Hello World" smart contract deployed on **Hedera Testnet** using the Hedera Smart Contract Service (HSCS) via EVM/JSON-RPC.

> Learning project by **Francisco Josias da Silva Batista** (Quixadá, Ceará, Brazil), built as a first hands-on step in my Hedera journey to ground my Developer Ambassador application in real usage.

## Deployed contract (testnet)

- Contract address: `0xb2eE0707808687bbE1A907be5927548Bf30D070C`
- HashScan: https://hashscan.io/testnet/contract/0xb2eE0707808687bbE1A907be5927548Bf30D070C
- Initial message: `Hello, Hedera! from Josias Batista (Quixadá, Brazil)`

## What this project does
- `HelloHedera.sol`: a simple Solidity contract that stores a greeting message, exposes `getMessage()` / `setMessage()`, tracks `updateCount`, and emits `MessageUpdated`.
- Deploy script: deploys the contract to Hedera Testnet (chainId `296`) via Hardhat.

## Stack
- Solidity `0.8.20`
- Hardhat + `@nomicfoundation/hardhat-toolbox`
- Hedera JSON-RPC relay (Hashio): `https://testnet.hashio.io/api`

## Prerequisites
- Node.js 18+ and npm
- A Hedera testnet account with ECDSA key (get one at https://portal.hedera.com/)
- Testnet HBAR (free from the Hedera portal faucet)

## Setup
```bash
npm install
cp .env.example .env
# Edit .env and set HEDERA_PRIVATE_KEY (0x... ECDSA private key)
```

## Compile
```bash
npm run compile
```

## Deploy to Hedera Testnet
```bash
npm run deploy:testnet
```

Expected output (example):
```text
HelloHedera deployed to: 0x<contract_address>
Initial message: Hello, Hedera! from Josias Batista (Quixadá, Brazil)
```

## Verify / interact
- View the contract on HashScan (testnet): https://hashscan.io/testnet/contract/0xb2eE0707808687bbE1A907be5927548Bf30D070C
- You can interact via Hardhat console or any EVM wallet/tool pointing to Hedera testnet (chainId 296).

## Why Hedera
I come from Solidity (EVM/ERC-20/721/1155) and Rust/Soroban (Stellar). Hedera's EVM-compatible smart contract service (HSCS) is a natural bridge for onboarding EVM developers to the Hedera ecosystem while learning Hedera-native services (HTS, consensus, etc.).

## References
- Hedera docs: https://docs.hedera.com/hedera/
- Smart contracts on Hedera: https://docs.hedera.com/hedera/core-concepts/smart-contracts
- Hedera portal (testnet account/faucet): https://portal.hedera.com/
- HashScan explorer: https://hashscan.io/testnet
